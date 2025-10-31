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
        @row-del="handleDel"
        @sort-change="sortChange"
        @search-change="searchChange"
      >
        <template #menu-left>
          <el-button
            type="primary"
            @click="openPlanFormModal({ type: BUTTON_ENUM.ADD })"
            >实施组织方案提交
          </el-button>
          <el-button
            type="primary"
            @click="openOpinionFormModal({ type: BUTTON_ENUM.SUBMIT_SIGN })"
            >综合评审意见提交
          </el-button>
        </template>

        <template #menu="{ size, row }">
          <el-button
            v-if="getPermissions(BUTTON_ENUM.VIEW, row)"
            :text="true"
            :size="size"
            type="primary"
            icon="el-icon-view"
            @click="openReviewFormModal({ type: BUTTON_ENUM.VIEW, data: row })"
          >
            查看
          </el-button>
          <el-button
            v-if="getPermissions(BUTTON_ENUM.EDIT, row)"
            :text="true"
            :size="size"
            type="primary"
            icon="el-icon-edit"
            @click="openPlanFormModal({ type: BUTTON_ENUM.EDIT, data: row })"
          >
            编辑
          </el-button>
          <el-button
            v-if="getPermissions(BUTTON_ENUM.APPROVE, row)"
            :text="true"
            :size="size"
            type="primary"
            icon="el-icon-check"
            @click="
              openReviewFormModal({ type: BUTTON_ENUM.APPROVE, data: row })
            "
            >初审
          </el-button>
          <el-button
            v-if="getPermissions(BUTTON_ENUM.SUBMIT_REVIEW, row)"
            :text="true"
            :size="size"
            type="primary"
            icon="el-icon-check"
            @click="
              openReviewFormModal({
                type: BUTTON_ENUM.SUBMIT_REVIEW,
                data: row
              })
            "
            >提交评审
          </el-button>
          <el-button
            v-if="getPermissions(BUTTON_ENUM.REVIEW, row)"
            :text="true"
            :size="size"
            type="primary"
            icon="el-icon-check"
            @click="
              openReviewFormModal({ type: BUTTON_ENUM.REVIEW, data: row })
            "
            >评审
          </el-button>
          <el-button
            v-if="getPermissions(BUTTON_ENUM.SIGN, row)"
            :text="true"
            :size="size"
            type="primary"
            icon="el-icon-check"
            @click="openReviewFormModal({ type: BUTTON_ENUM.SIGN, data: row })"
            >签审
          </el-button>
        </template>
      </avue-crud>
      <!-- 实施组织方案提交表单 -->
      <plan-form-modal ref="planFormModalRef" @refresh="refreshChange" />
      <!-- 综合评审意见表单 -->
      <opinion-form-modal ref="opinionFormModalRef" @refresh="refreshChange" />
      <!-- 评审人员提交表单 -->
      <reviewer-form-modal
        ref="reviewerFormModalRef"
        @refresh="refreshChange"
      />
      <!-- 评审/详情表单 -->
      <review-form-modal ref="reviewFormModalRef" @refresh="refreshChange" />
    </basic-container>
  </div>
</template>
<script lang="ts">
/**
 * 项目实施方案列表页面
 */
import { getCurrentInstance, reactive, toRefs, useTemplateRef } from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { filterForm } from "@/utils/gcbd-util";
import { getPage, delObj, type ObjVO } from "@/api/pms/implementationplan";
import { tableOption } from "@/const/crud/pms/implementationplan";
import PlanFormModal from "./components/plan-form-modal.vue";
import OpinionFormModal from "./components/opinion-form-modal.vue";
import ReviewFormModal from "./components/review-form-modal.vue";
import ReviewerFormModal from "./components/reviewer-form-modal.vue";
import { BUTTON_ENUM, STATUS_ENUM } from "./button_enum";
import { useUserStore } from "@/store/modules/user";
export default {
  name: "implementationplan",
  components: {
    PlanFormModal,
    OpinionFormModal,
    ReviewerFormModal,
    ReviewFormModal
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
        return !!permissions["pms:implementationplan:get"];
      }
      if (key === BUTTON_ENUM.ADD) {
        return !!permissions["pms:implementationplan:add"];
      }
      // 编辑
      if (key === BUTTON_ENUM.EDIT) {
        const edit = [
          STATUS_ENUM.DRAFT,
          STATUS_ENUM.FIRST_TRIAL_REJECT
        ].includes(approvalStatus);
        const permission = !!permissions["pms:implementationplan:edit"];
        const isMe = creatorId === sysUser.id;
        return permission && edit && isMe;
      }
      // 初审 TODO 以下按钮权限未添加
      if (key === BUTTON_ENUM.APPROVE) {
        const permission = !!permissions["pms:implementationplan:approval"];
        const edit = STATUS_ENUM.FIRST_TRIAL === approvalStatus;
        return permission && edit;
      }
      // 评审
      if (key === BUTTON_ENUM.REVIEW) {
        const permission = !!permissions["pms:implementationplan:review"];
        const edit = STATUS_ENUM.REVIEWING === approvalStatus;
        return permission && edit;
      }
      // 提交评审人员
      if (key === BUTTON_ENUM.SUBMIT_REVIEW) {
        const permission = !!permissions["pms:implementationplan:submitReview"];
        const edit = STATUS_ENUM.FIRST_TRIAL_COMPLETE === approvalStatus;
        return permission && edit;
      }
      if (key === BUTTON_ENUM.SUBMIT_REVIEW) {
        const permission = !!permissions["pms:implementationplan:submitReview"];
        const edit = STATUS_ENUM.REVIEW_COMPLETE === approvalStatus;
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
    //--------------------组织方案表单---------------------
    const planFormModalRef =
      useTemplateRef<InstanceType<typeof PlanFormModal>>("planFormModalRef");
    function openPlanFormModal({
      type,
      data
    }: {
      type: BUTTON_ENUM;
      data?: Recordable;
    }) {
      planFormModalRef.value.openModal({ data, type });
    }
    //--------------------综合评审意见表单---------------------
    const opinionFormModalRef = useTemplateRef<
      InstanceType<typeof OpinionFormModal>
    >("opinionFormModalRef");

    function openOpinionFormModal({
      type,
      data
    }: {
      type: BUTTON_ENUM;
      data?: Recordable;
    }) {
      opinionFormModalRef.value.openModal({ data, type });
    }
    //--------------------评审人员提交表单---------------------
    const reviewerFormModalRef = useTemplateRef<
      InstanceType<typeof ReviewerFormModal>
    >("reviewerFormModalRef");
    function openReviewerFormModal({
      type,
      data
    }: {
      type: BUTTON_ENUM;
      data?: Recordable;
    }) {
      reviewerFormModalRef.value.openModal({ data, type });
    }
    //--------------------评审/查询表单---------------------
    const reviewFormModalRef =
      useTemplateRef<InstanceType<typeof ReviewFormModal>>(
        "reviewFormModalRef"
      );
    function openReviewFormModal({
      type,
      data
    }: {
      type: BUTTON_ENUM;
      data?: Recordable;
    }) {
      reviewFormModalRef.value.openModal({ data, type });
    }
    return {
      ...toRefs(data),
      permissions,
      getPermissions,
      getPageF,
      handleDel,
      searchChange,
      sortChange,
      refreshChange,
      openPlanFormModal,
      openOpinionFormModal,
      openReviewerFormModal,
      openReviewFormModal,
      BUTTON_ENUM
    };
  }
};
</script>

<style lang="scss" scoped></style>
