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
        <template #header="{}">
          <div class="px-1 my-2">
            <el-row :gutter="10" justify="space-between">
              <el-col
                v-for="item in cardConfig"
                :key="item.key"
                :span="4"
                :xl="4"
                :lg="4"
                :md="12"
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
      </avue-crud>
    </basic-container>
  </div>
</template>
<script lang="ts">
/**
 * 商机管理列表页面
 */
import { computed, getCurrentInstance, reactive, ref, toRefs } from "vue";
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
} from "@/api/pms/opportunityinfo";
import { tableOption } from "@/const/crud/pms/opportunityinfo";

export default {
  name: "opportunityinfo",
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
    const permissionList = computed(() => {
      return {
        addBtn: permissions["pms:opportunityinfo:add"] ? true : false,
        delBtn: permissions["pms:opportunityinfo:del"] ? true : false,
        editBtn: permissions["pms:opportunityinfo:edit"] ? true : false,
        viewBtn: permissions["pms:opportunityinfo:get"] ? true : false
      };
    });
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
    // 统计卡片配置
    const cardConfig = ref([
      {
        label: "商机总数",
        value: 0,
        key: "opportunityTotalCount"
      },
      {
        label: "跟进中商机",
        value: 0,
        key: "opportunityFollowUpCount"
      },
      {
        label: "重点跟进商机",
        value: 0,
        key: "opportunityKeyTrackingCount"
      },
      {
        label: "立项商机",
        value: 0,
        key: "opportunityProjectApprovalCount"
      },
      {
        label: "商机转换率",
        value: "0",
        key: "opportunityConversionRate"
      }
    ]);
    async function getCardsData() {
      const { data } = await getCount();
      if (data) {
        cardConfig.value.forEach(item => {
          item.value = data[item.key];
          if (item.key === "opportunityConversionRate") {
            item.value = data[item.key] + "%";
          }
        });
      }
    }
    getCardsData();
    return {
      ...toRefs(data),
      cardConfig,
      permissions,
      permissionList,
      getPageF,
      handleDel,
      handleUpdate,
      handleSave,
      searchChange,
      sortChange,
      refreshChange
    };
  }
};
</script>

<style lang="scss" scoped></style>
