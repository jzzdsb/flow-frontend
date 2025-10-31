<template>
  <div>
    <basic-container>
      <el-tabs v-model="tabsActive" @tab-change="handleTabsChange">
        <el-tab-pane
          v-for="tab in tabs"
          :key="tab.value"
          :label="tab.label"
          :name="tab.value"
        />
      </el-tabs>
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
        <template #header="{}">
          <div class="px-1 my-2">
            <el-row :gutter="10">
              <el-col
                v-for="(card, index) in cardConfig"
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
                    class="flex flex-row items-center justify-between gap-2 p-4 h-20 bg-gradient-to-r from-blue-50 to-fuchsia-50"
                  >
                    <div
                      v-for="item in card"
                      :key="item.key"
                      class="flex flex-col items-start"
                    >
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
        <template #menu-left="{ size }">
          <el-button
            :size="size"
            type="primary"
            icon="el-icon-plus"
            @click="handleOpenFormModal({ type: BUTTON_ENUM.ADD })"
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
            @click="handleOpenFormModal({ type: BUTTON_ENUM.VIEW, data: row })"
          >
            查看
          </el-button>
          <el-button
            v-if="getPermissions(BUTTON_ENUM.EDIT, row)"
            :text="true"
            :size="size"
            type="primary"
            icon="el-icon-edit"
            @click="handleOpenFormModal({ type: BUTTON_ENUM.EDIT, data: row })"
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
              handleOpenFormModal({ type: BUTTON_ENUM.APPROVE, data: row })
            "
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
 * 项目预立项列表页面
 */
import {
  computed,
  getCurrentInstance,
  reactive,
  ref,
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
  getCount,
  type ObjVO
} from "@/api/pms/pmpreproject";
import { remote } from "@/api/upms/dict";
import { tableOption } from "@/const/crud/pms/pmpreproject";
import FormModal from "./components/form-modal.vue";
import { APPROVAL_STATUS_ENUM, BUTTON_ENUM } from "@/const/crud/pms/enum";
import { useUserStore } from "@/store/modules/user";
export default {
  name: "pmpreproject",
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
      tableOption: tableOption
    });
    // 获取权限
    const permissions = usePermissionStoreHook().permissions;
    const sysUser = useUserStore().sysUser;
    const getPermissions = (key, row) => {
      const { approvalStatus, creatorId } = row || {};
      if (key === BUTTON_ENUM.VIEW) {
        return !!permissions["pms:pmpreproject:get"];
      }
      // 编辑
      if (key === BUTTON_ENUM.EDIT) {
        const edit = [
          APPROVAL_STATUS_ENUM.DRAFT,
          APPROVAL_STATUS_ENUM.REJECTED
        ].includes(approvalStatus);
        const permission = !!permissions["pms:pmpreproject:edit"];
        const isMe = creatorId === sysUser.id;
        return permission && edit && isMe;
      }
      // 删除
      if (key === BUTTON_ENUM.DELETE) {
        const del = APPROVAL_STATUS_ENUM.DRAFT === approvalStatus;
        const permission = !!permissions["pms:pmpreproject:del"];
        const isMe = creatorId === sysUser.id;
        return permission && del && isMe;
      }
      if (key === BUTTON_ENUM.ADD) {
        return !!permissions["pms:pmpreproject:add"];
      }
      if (key === BUTTON_ENUM.APPROVE) {
        const permission = !!permissions["pms:pmpreproject:approval"];
        const edit = APPROVAL_STATUS_ENUM.PENDING === approvalStatus;
        return permission && edit;
      }
      if (key === BUTTON_ENUM.REVOKE) {
        const del = APPROVAL_STATUS_ENUM.PENDING === approvalStatus;
        const permission = !!permissions["pms:pmpreproject:revoke"];
        const isMe = creatorId === sysUser.id;
        return permission && del && isMe;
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
          ...data.paramsSearch,
          projectCategory: tabsActive.value // 项目类别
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
    //--------------------tabs---------------------
    const tabsActive = ref("");
    const tabs = ref([
      {
        label: "全部",
        value: ""
      }
    ]);
    async function getTabs() {
      const { data: rdata } = await remote("pms_project_category");
      if (rdata) {
        tabs.value.push(...rdata);
        tabsActive.value = tabs.value[0].value;
      }
    }
    getTabs();

    function handleTabsChange() {
      data.page.currentPage = 1;
      refreshChange();
    }
    //-----------------统计卡片配置------------------------
    const cardConfig = ref([
      [
        {
          label: "项目预估(万元)",
          value: "0",
          key: "budgetEstimateMoney",
          formatter: "money"
        },
        {
          label: "预立项数量",
          value: "0",
          key: "pmPreProjectCount",
          formatter: "count"
        }
      ],
      [
        {
          label: "中标项目(万元)",
          value: "0",
          key: "contractAwardedProjectMoney",
          formatter: "money"
        },
        {
          label: "中标项目数量",
          value: "0",
          key: "contractAwardedProjectCount",
          formatter: "count"
        }
      ],
      [
        {
          label: "合同签署(万元)",
          value: "0",
          key: "contractSignedMoney",
          formatter: "money"
        },
        {
          label: "合同签署项目",
          value: "0",
          key: "contractSignedCount",
          formatter: "count"
        }
      ],
      [
        {
          label: "项目中标率",
          value: "0",
          key: "projectBidRate",
          formatter: "percent"
        }
      ]
    ]);
    const formatters = {
      money: (value: number) =>
        value.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        }),
      count: (value: number) => value.toLocaleString("en-US"),
      percent: (value: number) => value + "%",
      default: (value: number) => value
    };
    async function getCardsData() {
      const { data } = await getCount();
      if (data) {
        cardConfig.value.forEach(item => {
          item.forEach(card => {
            const formatter = formatters[card.formatter] || formatters.default;
            console.log(formatter);

            card.value = formatter(data[card.key]);
          });
        });
      }
    }
    getCardsData();
    const crudRef = useTemplateRef<any>("crudRef");

    //--------------------查看或者审批---------------------
    const formModalRef =
      useTemplateRef<InstanceType<typeof FormModal>>("formModalRef");
    /**
     * 打开查看或者审批弹窗
     * @param data 当前行数据
     * @param type 操作
     */
    function handleOpenFormModal({
      data,
      type
    }: {
      data?: ObjVO;
      type: BUTTON_ENUM;
    }) {
      formModalRef.value?.openModal({
        data: data,
        type: type
      });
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
      tabsActive,
      tabs,
      handleTabsChange,
      cardConfig,
      handleOpenFormModal,
      BUTTON_ENUM
    };
  }
};
</script>

<style lang="scss" scoped></style>
