<template>
  <div>
    <basic-container>
      <avue-crud
        ref="crud"
        v-model:page="page"
        :data="tableData"
        :table-loading="tableLoading"
        :option="todoTableOption"
        @on-load="getPageF"
        @refresh-change="refreshChange"
        @sort-change="sortChange"
        @search-change="searchChange"
      >
        <template #menu="{ row, size }">
          <el-button
            :text="true"
            type="primary"
            :size="size"
            @click="openReviewDrawer(row)"
          >
            详情
          </el-button>
        </template>
      </avue-crud>

      <ReviewDrawer ref="reviewDrawerRef" @refresh="refreshChange" />
    </basic-container>
  </div>
</template>
<script setup lang="ts">
import { useTemplateRef, toRefs, reactive } from "vue";
import { useRoute } from "vue-router";
import { todoTableOption } from "./data";
import { getTodoList } from "@/api/upms/workflow";
import { filterForm } from "@/utils/gcbd-util";
import ReviewDrawer from "./components/review-drawer.vue";
const data = reactive({
  tableData: [],
  paramsSearch: {} as Record<string, any>,
  tableLoading: true,
  page: {
    total: 0, // 总页数
    currentPage: 1, // 当前页数
    pageSize: 20, // 每页显示多少条
    ascs: "", //升序字段
    descs: "" //降序字段
  }
});
const { tableData, tableLoading, page } = toRefs(data);

// 从路由查询参数预填筛选条件，避免 onMounted 触发二次请求
const route = useRoute();
const { title } = route.query as Record<string, string>;
if (title) {
  data.paramsSearch.title = title;
}

/**
 * 分页加载数据
 */
function getPageF(page, params?: any) {
  tableLoading.value = true;
  getTodoList(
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

//--------------------审核抽屉---------------------
const reviewDrawerRef =
  useTemplateRef<InstanceType<typeof ReviewDrawer>>("reviewDrawerRef");

function openReviewDrawer(data: Recordable) {
  reviewDrawerRef.value?.openDrawer({ data, drawerType: "todo" });
}

// 移除 onMounted 中的二次 getPageF 调用（保留首次加载由 avue-crud 的 @on-load 触发）
</script>

<style scoped lang="scss"></style>
