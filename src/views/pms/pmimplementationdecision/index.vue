<template>
  <div>
    <basic-container>
      <avue-crud
        ref="crud"
        v-model="form"
        v-model:page="page"
        :data="tableData"
        :permission="getPermissions"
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
        <template #menu-left="{ size }">
          <el-button
            :size="size"
            type="primary"
            icon="el-icon-plus"
            @click="openFormModal({ type: BUTTON_ENUM.ADD })"
          >
            新增
          </el-button>
        </template>
        <template #menu="{ size, row }">
          <el-button
            v-if="getPermissions(BUTTON_ENUM.VIEW, row)"
            :text="true"
            :size="size"
            type="primary"
            icon="el-icon-view"
            @click="openFormModal({ type: BUTTON_ENUM.VIEW, data: row })"
          >
            查看
          </el-button>
          <el-button
            v-if="getPermissions(BUTTON_ENUM.EDIT, row)"
            :text="true"
            :size="size"
            type="primary"
            icon="el-icon-edit"
            @click="openFormModal({ type: BUTTON_ENUM.EDIT, data: row })"
          >
            编辑
          </el-button>
          <el-button
            v-if="getPermissions(BUTTON_ENUM.APPROVE, row)"
            :text="true"
            :size="size"
            type="primary"
            icon="el-icon-check"
            @click="openFormModal({ type: BUTTON_ENUM.APPROVE, data: row })"
            >审批
          </el-button>
        </template>
      </avue-crud>
      <form-modal ref="formModalRef" @refresh="refreshChange" />
    </basic-container>
  </div>
</template>
<script lang="ts">
/**
 * 项目实施决策列表页面
 */
import {
  computed,
  getCurrentInstance,
  reactive,
  toRefs,
  useTemplateRef
} from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { filterForm } from "@/utils/gcbd-util";
import {
  getPage,
  getObj,
  addObj,
  putObj,
  delObj,
  type ObjVO
} from "@/api/pms/implementationdecision";
import { tableOption } from "@/const/crud/pms/implementationdecision";
import FormModal from "./components/form-modal.vue";
import { APPROVAL_STATUS_ENUM, BUTTON_ENUM } from "@/const/crud/pms/enum";
import { useUserStore } from "@/store/modules/user";
export default {
  name: "implementationdecision",
  components: {
    FormModal
  },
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
      tableOption: tableOption
    });
    // 获取权限
    const permissions = usePermissionStoreHook().permissions;
    const sysUser = useUserStore().sysUser;
    const getPermissions = (key, row) => {
      const { approvalStatus, creatorId } = row || {};
      if (key === BUTTON_ENUM.VIEW) {
        return !!permissions["pms:implementationdecision:get"];
      }
      // 编辑
      if (key === BUTTON_ENUM.EDIT) {
        const edit = [
          APPROVAL_STATUS_ENUM.DRAFT,
          APPROVAL_STATUS_ENUM.REJECTED
        ].includes(approvalStatus);
        const permission = !!permissions["pms:implementationdecision:edit"];
        const isMe = creatorId === sysUser.id;
        return permission && edit && isMe;
      }
      // 删除
      if (key === BUTTON_ENUM.DELETE) {
        const del = APPROVAL_STATUS_ENUM.DRAFT === approvalStatus;
        const permission = !!permissions["pms:implementationdecision:del"];
        const isMe = creatorId === sysUser.id;
        return permission && del && isMe;
      }
      if (key === BUTTON_ENUM.ADD) {
        return !!permissions["pms:implementationdecision:add"];
      }
      if (key === BUTTON_ENUM.APPROVE) {
        const permission = !!permissions["pms:implementationdecision:approval"];
        const edit = APPROVAL_STATUS_ENUM.PENDING === approvalStatus;
        return permission && edit;
      }
      return true;
    };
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
    //--------------------弹窗---------------------
    const formModalRef =
      useTemplateRef<InstanceType<typeof FormModal>>("formModalRef");
    function openFormModal(option: { type: BUTTON_ENUM; data?: Recordable }) {
      formModalRef.value.openModal(option);
    }
    return {
      ...toRefs(data),
      permissions,
      getPermissions,
      getPageF,
      handleDel,
      handleUpdate,
      handleSave,
      searchChange,
      sortChange,
      refreshChange,
      openFormModal,
      BUTTON_ENUM
    };
  }
};
</script>

<style lang="scss" scoped></style>
