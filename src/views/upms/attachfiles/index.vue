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
            <el-divider direction="vertical" style="margin: 0 8px" />
          </div>
          <div style="display: flex; align-items: center; gap: 8px">
            <!-- 修改为普通按钮，点击时先选择文件类型 -->
            <el-button
              type="primary"
              size="default"
              icon="Upload"
              :loading="uploadLoading"
              @click="showFileTypeDialog"
            >
              文件上传
            </el-button>
            <!-- 隐藏的文件上传组件 -->
            <el-upload
              ref="uploadRef"
              :show-file-list="false"
              :before-upload="handleBeforeUpload"
              :http-request="handleFileUpload"
              accept="*"
              style="display: none"
            />
          </div>
        </template>

        <!-- 修改操作列，添加预览按钮 -->
        <template #menu="{ row }">
          <el-button type="text" icon="View" @click="handleFiewView(row)">
            预览
          </el-button>
          <el-button type="text" icon="Download" @click="handleDownload(row)">
            下载
          </el-button>
        </template>
      </avue-crud>
    </basic-container>

    <!-- 文件类型选择对话框 -->
    <el-dialog
      v-model="fileTypeDialogVisible"
      title="选择文件类型"
      width="400px"
      :close-on-click-modal="false"
    >
      <el-form :model="fileTypeForm" label-width="80px">
        <el-form-item label="文件类型" required>
          <el-select
            v-model="fileTypeForm.type"
            placeholder="请选择文件类型"
            style="width: 100%"
            :loading="fileTypeLoading"
          >
            <el-option
              v-for="item in fileTypeOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input
            v-model="fileTypeForm.description"
            placeholder="请输入文件描述（可选）"
            type="textarea"
            :rows="3"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="fileTypeDialogVisible = false">取消</el-button>
          <el-button
            type="primary"
            :disabled="!fileTypeForm.type"
            @click="confirmFileType"
            >确定</el-button
          >
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts">
/**
 * 附件表列表页面
 */
import {
  computed,
  getCurrentInstance,
  reactive,
  toRefs,
  ref,
  onMounted,
  nextTick
} from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { filterForm } from "@/utils/gcbd-util";
import {
  getPage,
  getObj,
  addObj,
  putObj,
  delObj,
  importFile,
  getAttachfileTypeDict,
  type ObjVO
} from "@/api/upms/attachfiles";
import { tableOption } from "@/const/crud/upms/attachfiles";
import { useFile } from "@/hooks/web/useFile";
export default {
  name: "attachfiles",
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
      uploadLoading: false,
      tableOption: tableOption,
      // 新增文件类型选择相关状态
      fileTypeDialogVisible: false,
      fileTypeForm: {
        type: "",
        description: ""
      },
      fileTypeOptions: [], // 存储从接口获取的文件类型选项
      fileTypeLoading: false,
      selectedFileType: "" // 存储选择的文件类型
    });

    // 获取权限
    const permissions = usePermissionStoreHook().permissions;
    const permissionList = computed(() => {
      return {
        addBtn: false, // 禁用新增按钮
        delBtn: permissions["upms:attachfiles:del"] ? true : false,
        editBtn: false, // 禁用修改按钮
        viewBtn: permissions["upms:attachfiles:get"] ? true : false
      };
    });

    /**
     * 获取文件类型字典数据
     */
    async function loadFileTypeOptions() {
      try {
        data.fileTypeLoading = true;
        const response = await getAttachfileTypeDict();
        if (response && response.data) {
          data.fileTypeOptions = response.data.map(item => ({
            label: item.label || item.dictLabel,
            value: item.value || item.dictValue
          }));
        } else {
          data.fileTypeOptions = [];
          proxy.$message({
            showClose: true,
            message: "未找到文件类型配置，请联系管理员",
            type: "warning"
          });
        }
      } catch (error) {
        console.error("获取文件类型字典失败:", error);
        proxy.$message({
          showClose: true,
          message: "获取文件类型失败",
          type: "error"
        });
        data.fileTypeOptions = [];
      } finally {
        data.fileTypeLoading = false;
      }
    }

    /**
     * 显示文件类型选择对话框
     */
    function showFileTypeDialog() {
      // 如果文件类型选项为空，先加载
      if (data.fileTypeOptions.length === 0) {
        loadFileTypeOptions();
      }

      data.fileTypeForm = {
        type: "",
        description: ""
      };
      data.fileTypeDialogVisible = true;
    }

    /**
     * 确认文件类型选择
     */
    function confirmFileType() {
      if (!data.fileTypeForm.type) {
        proxy.$message({
          showClose: true,
          message: "请选择文件类型",
          type: "warning"
        });
        return;
      }

      data.selectedFileType = data.fileTypeForm.type;
      data.fileTypeDialogVisible = false;

      // 触发文件选择
      const uploadInput =
        uploadRef.value.$el.querySelector('input[type="file"]');
      if (uploadInput) {
        uploadInput.click();
      }
    }

    /**
     * 分页加载数据
     */
    function getPageF(page, params?: any) {
      data.tableLoading = true;
      getPage(
        filterForm({
          current: page.currentPage,
          size: page.pageSize,
          descs: data.page.descs,
          ascs: data.page.ascs,
          ...params,
          ...data.paramsSearch
        })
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
     * 文件上传前验证
     */
    function handleBeforeUpload(file) {
      const isLt50M = file.size / 1024 / 1024 < 50;

      if (!isLt50M) {
        proxy.$message({
          showClose: true,
          message: "文件大小不能超过50MB",
          type: "error"
        });
        return false;
      }
      return true;
    }

    /**
     * 文件上传
     */
    function handleFileUpload(options): Promise<void> {
      data.uploadLoading = true;

      // 调用 importFile API，传递选择的文件类型和描述信息
      return importFile(
        options.file,
        data.selectedFileType,
        data.fileTypeForm.description
      )
        .then(result => {
          if (result.ok || result.code === 0) {
            const selectedTypeLabel =
              data.fileTypeOptions.find(
                item => item.value === data.selectedFileType
              )?.label || "文件";
            proxy.$message({
              showClose: true,
              message: `${selectedTypeLabel}上传成功`,
              type: "success"
            });
            // 刷新表格数据
            getPageF(data.page);
            // 重置选择的文件类型
            data.selectedFileType = "";
          } else {
            throw new Error(result.msg || "上传失败");
          }
        })
        .catch(error => {
          const message = error.message || "文件上传失败";
          proxy.$message({
            showClose: true,
            message: message,
            type: "error"
          });
        })
        .finally(() => {
          data.uploadLoading = false;
        });
    }
    const { downloadFile, previewFile } = useFile();
    /**
     * 文件下载
     */
    function handleDownload(row: ObjVO) {
      downloadFile({ id: row.id, name: row.name, systemName: row.systemName });
    }

    // 组件挂载时加载文件类型选项
    onMounted(() => {
      loadFileTypeOptions();
    });
    const { openPreviewModal } = previewFile();
    function handleFiewView(row: ObjVO) {
      openPreviewModal({
        id: row.id,
        name: row.name,
        systemName: row.systemName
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
      loadFileTypeOptions,
      showFileTypeDialog,
      confirmFileType,
      handleBeforeUpload,
      handleFileUpload,
      handleDownload,
      handleFiewView
    };
  }
};
</script>

<style lang="scss" scoped></style>
