<template>
  <div>
    <basic-container>
      <avue-crud
        ref="crud"
        v-model="form"
        v-model:page="page"
        :data="tableData"
        :permission="permissionList"
        :table-loading="tableLoading"
        :option="tableOption"
        @on-load="getPageF"
        @refresh-change="refreshChange"
        @row-update="handleUpdate"
        @row-save="handleSave"
        @row-del="handleDel"
        @sort-change="sortChange"
        @search-change="searchChange"
      >
        <!-- 在avue-crud的menu-left插槽中添加自定义按钮 -->
        <template #menu-left>
          <div style="display: flex; align-items: center; gap: 8px">
            <el-divider direction="vertical" style="margin: 0 8px;"></el-divider>
          </div>
          <div style="display: flex; align-items: center; gap: 8px">
            <el-button type="primary" size="default" icon="Download" @click="handleDownloadTemplate"
              :loading="downloadLoading">
              下载模板
            </el-button>
            <el-upload ref="uploadRef" :show-file-list="false" :before-upload="handleBeforeUpload"
              :http-request="handleFileImport" accept=".xlsx,.xls" style="display: inline-block;">
              <el-button type="primary" size="default" icon="Upload" :loading="importLoading">
                文件导入
              </el-button>
            </el-upload>
          </div>
        </template>
      </avue-crud>
    </basic-container>
  </div>
</template>
<script lang="ts">
/**
 * 公司资质列表表列表页面
 */
import { computed, getCurrentInstance, reactive, toRefs, ref } from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { filterForm } from "@/utils/gcbd-util";
import {
  getPage,
  getObj,
  addObj,
  putObj,
  delObj,
  downloadTemplate,
  importFile,
  type ObjVO
} from "@/api/crm/companyqualificationlist";
import { tableOption } from "@/const/crud/crm/companyqualificationlist";

export default {
  name: "companyqualificationlist",
  setup() {
    const { proxy } = getCurrentInstance();
    const uploadRef = ref();

    const data = reactive({
      form: {} as ObjVO,
      tableData: [],
      page: {
        total: 0, // 总页数
        currentPage: 1, // 当前页数
        pageSize: 20, // 每页显示多少条
        ascs: "", //升序字段
        descs: "" //降序字段
      },
      paramsSearch: {} as ObjVO,
      tableLoading: false,
      downloadLoading: false,
      importLoading: false,
      tableOption: tableOption
    });
    // 获取权限
    const permissions = usePermissionStoreHook().permissions;
    const permissionList = computed(() => {
      return {
        addBtn: permissions["crm:companyqualificationlist:add"] ? true : false,
        delBtn: permissions["crm:companyqualificationlist:del"] ? true : false,
        editBtn: permissions["crm:companyqualificationlist:edit"] ? true : false,
        viewBtn: permissions["crm:companyqualificationlist:get"] ? true : false
      };
    });
    /**
     * 分页加载数据
     */
    function getPageF(page, params?: any) {
      data.tableLoading = true;
      getPage(filterForm({
        current: page.currentPage,
        size: page.pageSize,
        descs: data.page.descs,
        ascs: data.page.ascs,
        ...params,
        ...data.paramsSearch})
      )
        .then(response => {
          data.tableData = response.data.records;
          data.page.total = response.data.total;
          data.page.currentPage = page.currentPage;
          data.page.pageSize = page.pageSize;
          data.tableLoading = false;
        })
        .catch(() => {
          data.tableLoading = false;
        });
    }

    /**
     * 删除
     * @param row
     */
    function handleDel(row: ObjVO) {
      proxy
        .$confirm(proxy.$t("commons.confirmDelete"), proxy.$t("commons.tip"), {
          confirmButtonText: proxy.$t("commons.confirm"),
          cancelButtonText: proxy.$t("commons.cancel"),
          type: "warning"
        })
        .then(function () {
          return delObj(row.id);
        })
        .then(() => {
          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.delSuccess"),
            type: "success"
          });
          getPageF(data.page);
        });
    }
    /**
     * 修改
     * @param row
     */
    function handleUpdate(row: ObjVO, index, done, loading) {
      putObj(row)
        .then(() => {
          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.updateSuccess"),
            type: "success"
          });
          done();
          getPageF(data.page);
        })
        .catch(() => {
          loading();
        });
    }
    /**
     * 保存
     */
    function handleSave(row: ObjVO, done, loading) {
      addObj(row)
        .then(() => {
          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.addSuccess"),
            type: "success"
          });
          done();
          getPageF(data.page);
        })
        .catch(() => {
          loading();
        });
    }

    /**
     * 搜索
     */
    function searchChange(params, done) {
      params = filterForm(params);
      data.paramsSearch = params;
      data.page.currentPage = 1;
      getPageF(data.page, params);
      done();
    }

    /**
     * 排序
     */
    function sortChange(val) {
      const prop = val.prop
        ? val.prop.replace(/([A-Z])/g, "_$1").toLowerCase()
        : "";

      if (val.order == "ascending") {
        data.page.descs = "";
        data.page.ascs = prop;
      } else if (val.order == "descending") {
        data.page.ascs = "";
        data.page.descs = prop;
      } else {
        data.page.ascs = "";
        data.page.descs = "";
      }
      getPageF(data.page);
    }

    /**
     * 刷新
     */
    function refreshChange() {
      getPageF(data.page);
    }

    /**
     * 下载模板
     */
    function handleDownloadTemplate() {
      data.downloadLoading = true;
      downloadTemplate()
        .then(response => {
          // 创建下载链接
          const blob = new Blob([response.data], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          });
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = "公司资质上传模板文件.xlsx";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          window.URL.revokeObjectURL(url);

          proxy.$message({
            showClose: true,
            message: "模板下载成功",
            type: "success"
          });
        })
        .catch(() => {
          proxy.$message({
            showClose: true,
            message: "模板下载失败",
            type: "error"
          });
        })
        .finally(() => {
          data.downloadLoading = false;
        });
    }

    /**
     * 文件上传前验证
     */
    function handleBeforeUpload(file) {
      const isExcel = file.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
        file.type === "application/vnd.ms-excel";
      const isLt10M = file.size / 1024 / 1024 < 10;

      if (!isExcel) {
        proxy.$message({
          showClose: true,
          message: "只能上传Excel文件",
          type: "error"
        });
        return false;
      }
      if (!isLt10M) {
        proxy.$message({
          showClose: true,
          message: "文件大小不能超过10MB",
          type: "error"
        });
        return false;
      }
      return true;
    }

    /**
     * 文件导入 - 修复TypeScript类型错误
     */
    function handleFileImport(options): Promise<void> {
      data.importLoading = true;
      return importFile(options.file)
        .then(response => {
          proxy.$message({
            showClose: true,
            message: "文件导入成功",
            type: "success"
          });
          // 刷新表格数据
          getPageF(data.page);
        })
        .catch(error => {
          const message = error.response?.data?.message || "文件导入失败";
          proxy.$message({
            showClose: true,
            message: message,
            type: "error"
          });
        })
        .finally(() => {
          data.importLoading = false;
        });
    }

    return {
      ...toRefs(data),
      uploadRef,
      permissions,
      permissionList,
      getPageF,
      handleDel,
      handleUpdate,
      handleSave,
      searchChange,
      sortChange,
      refreshChange,
      handleDownloadTemplate,
      handleBeforeUpload,
      handleFileImport
    };
  }
};
</script>

<style lang="scss" scoped></style>
