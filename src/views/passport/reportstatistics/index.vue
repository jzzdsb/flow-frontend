<template>
  <div>
    <basic-container>
      <!-- 添加表头信息显示 -->
      <div
        class="report-header"
        style="
          margin-bottom: 16px;
          padding: 12px;
          background: #f5f7fa;
          border-radius: 4px;
        "
      >
        <span style="font-weight: 500; color: #606266">填报总数：</span>
        <span style="color: #409eff; font-weight: 600">{{
          reportSize || 0
        }}</span>
      </div>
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
        @sort-change="sortChange"
        @search-change="searchChange"
      />
    </basic-container>
  </div>
</template>
<script lang="ts">
/**
 * ${tableRemark}列表页面
 */
import { computed, getCurrentInstance, reactive, toRefs } from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { filterForm } from "@/utils/gcbd-util";
import { getPage, getObj, type ObjVO } from "@/api/passport/reportstatistics";
import { tableOption } from "@/const/crud/passport/reportstatistics";

export default {
  name: "reportstatistics",
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      form: {} as ObjVO,
      tableData: [],
      reportSize: 0, // 添加reportSize字段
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
        addBtn: false, // 禁用新增按钮
        delBtn: false, // 禁用删除按钮
        editBtn: false, // 禁用编辑按钮
        viewBtn: permissions["passport:reportstatistics:get"] ? true : false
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
          data.reportSize = response.data.reportSize || 0; // 获取reportSize值
          data.page.currentPage = page.currentPage;
          data.page.pageSize = page.pageSize;
          data.tableLoading = false;
        })
        .catch(() => {
          data.tableLoading = false;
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

    return {
      ...toRefs(data),
      permissions,
      permissionList,
      getPageF,
      searchChange,
      sortChange,
      refreshChange
    };
  }
};
</script>

<style lang="scss" scoped>
.report-header {
  display: flex;
  align-items: center;
  font-size: 14px;
}
</style>
