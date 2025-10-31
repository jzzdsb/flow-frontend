<template>
  <div>
    <basic-container>
      <el-tabs v-model="tabsActive">
        <el-tab-pane
          v-for="tab in tabs"
          :key="tab.value"
          :label="tab.label"
          :name="tab.value"
        />
      </el-tabs>
      <avue-crud
        :key="reload"
        ref="crudRef"
        v-model="form"
        v-model:page="page"
        :data="tableData"
        :permission="getPermissions"
        :table-loading="tableLoading"
        :option="tableOption"
        :beforeOpen="beforeOpen"
        :upload-preview="handleUploadPreview"
        @on-load="getPageF"
        @refresh-change="refreshChange"
        @row-update="handleUpdate"
        @row-save="handleSave"
        @row-del="handleDel"
        @sort-change="sortChange"
        @search-change="searchChange"
      >
        <template #header="{}">
          <div class="px-1 my-2">
            <el-row :gutter="10">
              <el-col
                v-for="(item, index) in cardConfig"
                :key="index"
                :span="6"
                :xl="6"
                :lg="6"
                :md="6"
                :sm="12"
                :xs="24"
              >
                <el-card shadow="never">
                  <div
                    class="flex flex-row items-center gap-2 p-4 h-20 bg-gradient-to-r from-blue-50 to-fuchsia-50"
                  >
                    <div class="flex flex-col items-start">
                      <span>{{ item.label }}</span>
                      <span class="text-xl font-bold">
                        {{ item.value }}
                      </span>
                    </div>
                  </div>
                </el-card>
              </el-col>
            </el-row>
          </div>
        </template>
        <template #menu-form-before>
          <el-button type="primary" icon="el-icon-check" @click="handleSubmit">
            提交
          </el-button>
        </template>
        <template #menu="{ size, row }">
          <el-button
            v-if="getPermissions(BUTTON_ENUM.VIEW, row)"
            :text="true"
            :size="size"
            type="primary"
            icon="el-icon-view"
            @click="handleView(row, true)"
          >
            查看
          </el-button>
          <el-button
            v-if="getPermissions(BUTTON_ENUM.APPROVE, row)"
            :text="true"
            :size="size"
            type="primary"
            icon="el-icon-check"
            @click="handleView(row, false)"
            >审批
          </el-button>
          <el-button
            v-if="getPermissions(BUTTON_ENUM.REVOKE, row)"
            :text="true"
            :size="size"
            type="primary"
            icon="el-icon-refresh-left"
            >撤销
          </el-button>
        </template>
      </avue-crud>
      <form-modal ref="formModalRef" @refresh="refreshChange" />
    </basic-container>
  </div>
</template>
<script lang="ts">
/**
 * 项目储备库列表页面
 */
import {
  getCurrentInstance,
  reactive,
  ref,
  toRefs,
  useTemplateRef,
  watch
} from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { filterForm } from "@/utils/gcbd-util";
import {
  getPage,
  addObj,
  putObj,
  delObj,
  getObj,
  getCount,
  type ObjVO
} from "@/api/pms/reserveprojectpool";
import { remote } from "@/api/upms/dict";
import { getTableOption } from "@/const/crud/pms/reserveprojectpool";
import FormModal from "./components/form-modal.vue";
import { generateCode } from "@/utils/pms/codeGenerate";
import { useFile } from "@/hooks/web/useFile";
import { APPROVAL_STATUS_ENUM, BUTTON_ENUM } from "@/const/crud/pms/enum";
import { useUserStore } from "@/store/modules/user";
export default {
  name: "reserveprojectpool",
  components: { FormModal },
  setup() {
    const { proxy } = getCurrentInstance();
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
      tableOption: getTableOption("1")
    });
    const reload = ref(Math.random());
    // 获取权限
    const permissions = usePermissionStoreHook().permissions;
    const sysUser = useUserStore().sysUser;
    const getPermissions = (key, row) => {
      const { approvalStatus, creatorId } = row || {};
      if (key === BUTTON_ENUM.VIEW) {
        return !!permissions["pms:reserveprojectpool:get"];
      }
      // 编辑
      if (key === BUTTON_ENUM.EDIT) {
        const edit = [
          APPROVAL_STATUS_ENUM.DRAFT,
          APPROVAL_STATUS_ENUM.REJECTED
        ].includes(approvalStatus);
        const permission = !!permissions["pms:reserveprojectpool:edit"];
        const isMe = creatorId === sysUser.id;
        return permission && edit && isMe;
      }
      // 删除
      if (key === BUTTON_ENUM.DELETE) {
        const del = APPROVAL_STATUS_ENUM.DRAFT === approvalStatus;
        const permission = !!permissions["pms:reserveprojectpool:del"];
        const isMe = creatorId === sysUser.id;
        return permission && del && isMe;
      }
      if (key === BUTTON_ENUM.ADD) {
        return !!permissions["pms:reserveprojectpool:add"];
      }
      if (key === BUTTON_ENUM.APPROVE) {
        const permission = !!permissions["pms:reserveprojectpool:approval"];
        const edit = APPROVAL_STATUS_ENUM.PENDING === approvalStatus;
        return permission && edit;
      }
      if (key === BUTTON_ENUM.REVOKE) {
        const del = APPROVAL_STATUS_ENUM.PENDING === approvalStatus;
        const permission = !!permissions["pms:reserveprojectpool:revoke"];
        const isMe = creatorId === sysUser.id;
        return permission && del && isMe;
      }
      return true;
    };
    const tabsActive = ref("1");
    const tabs = ref([]);
    async function getTabs() {
      const { data: rdata } = await remote("pms_project_category");
      if (rdata) {
        tabs.value = rdata.filter((item: any) => item.value !== "1"); // 过滤掉"市场经营类"
        tabsActive.value = tabs.value[0].value;
      }
    }
    getTabs();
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
          reserveProjectCategory: tabsActive.value, // 储备项目类别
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
      const { $responsibleDeptId, $ownerId } = data.form;
      Object.assign(row, {
        responsibleDeptName: $responsibleDeptId,
        ownerName: $ownerId,
        submitStatus: "1"
      });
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
      const { $responsibleDeptId, $ownerId } = data.form;
      Object.assign(row, {
        responsibleDeptName: $responsibleDeptId,
        ownerName: $ownerId,
        submitStatus: "1"
      });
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

    //--------------------统计卡片配置---------------------
    const cardConfig = ref([
      {
        label: "储备项目总数",
        value: 0,
        key: "reserveProjectTotalCount"
      },
      {
        label: "在库项目",
        value: 0,
        key: "reserveProjectInCount"
      },
      {
        label: "出库项目",
        value: 0,
        key: "reserveProjectOutCount"
      },
      {
        label: "项目转换率",
        value: "0%",
        key: "reserveProjectConversionRate"
      }
    ]);
    async function getCardsData() {
      const { data } = await getCount();
      if (data) {
        cardConfig.value.forEach(item => {
          item.value = data[item.key];
          if (item.key === "reserveProjectConversionRate") {
            item.value = data[item.key] + "%";
          }
        });
      }
    }
    getCardsData();
    //----------------------------------------表单---------------------
    const crudRef = useTemplateRef<any>("crudRef");
    const beforeOpen = (done, type, loading) => {
      // 编辑
      if ("edit" === type) {
        getObj(data.form.id).then(result => {
          data.form = result.data;
        });
      }
      // 新增逻辑
      if ("add" === type) {
        data.form.reserveProjectCode = generateCode();
        data.form.reserveProjectCategory = tabsActive.value;
      }
      done();
    };
    function handleSubmit() {
      crudRef.value.validate(async valid => {
        if (valid) {
          const { $responsibleDeptId, $ownerId, id } = data.form;
          const row = data.form;
          Object.assign(row, {
            responsibleDeptName: $responsibleDeptId,
            ownerName: $ownerId,
            submitStatus: "2"
          });
          try {
            !!id ? await putObj(row) : await addObj(row);
            crudRef.value.closeDialog();
            refreshChange();
          } catch (error) {
            console.log(error);
          } finally {
          }
        }
      });
    }
    // 监听tabs切换
    watch(
      () => tabsActive.value,
      newValue => {
        data.tableOption = getTableOption(newValue);
        reload.value = Math.random();
      }
    );
    //--------------------查看或者审批---------------------
    const formModalRef =
      useTemplateRef<InstanceType<typeof FormModal>>("formModalRef");
    /**
     * 打开查看或者审批弹窗
     * @param data 当前行数据
     * @param view 是否查看
     */
    function handleView(data: ObjVO, view = true) {
      formModalRef.value?.openModal({
        data: data,
        view: view
      });
    }
    //--------------------预览文件---------------------
    const { previewFile, FILE_CONST } = useFile();
    const { openPreviewModal } = previewFile();
    function handleUploadPreview(file) {
      openPreviewModal({
        id: file.url,
        name: file.name,
        systemName: FILE_CONST.FILE_BUCKET_CONST.PMS
      });
    }
    return {
      ...toRefs(data),
      BUTTON_ENUM: BUTTON_ENUM,
      crudRef,
      reload,
      tabsActive,
      tabs,
      cardConfig,
      permissions,
      getPermissions,
      getPageF,
      handleDel,
      handleUpdate,
      handleSave,
      searchChange,
      sortChange,
      refreshChange,
      beforeOpen,
      handleSubmit,
      handleView,
      handleUploadPreview
    };
  }
};
</script>

<style lang="scss" scoped></style>
