<template>
  <div>
    <basic-container>
      <avue-crud
        ref="crud"
        v-model:page="page"
        :data="tableData"
        :permission="permissionList"
        :table-loading="tableLoading"
        :option="myTableOption"
        @on-load="getPageF"
        @refresh-change="refreshChange"
        @sort-change="sortChange"
        @search-change="searchChange"
      >
        <template #menu="{ row, size }">
          <el-button
            type="primary"
            :text="true"
            :size="size"
            @click="openReviewDrawer(row)"
          >
            详情
          </el-button>
        </template>
      </avue-crud>
      <ReviewDrawer ref="reviewDrawerRef" />
    </basic-container>
  </div>
</template>
<script setup lang="ts">
import { useTemplateRef, toRefs, computed, reactive } from "vue";
import { useRoute } from "vue-router";
import { myTableOption } from "./data";
import { getMyProcessList } from "@/api/upms/workflow";
import { filterForm } from "@/utils/gcbd-util";
import { usePermissionStoreHook } from "@/store/modules/permission";
import ReviewDrawer from "./components/review-drawer.vue";
const data = reactive({
  tableData: [],
  paramsSearch: {} as Record<string, any>,
  tableLoading: true,
  page: {
    total: 0,
    currentPage: 1,
    pageSize: 20,
    ascs: "",
    descs: ""
  }
});
const { tableData, tableLoading, page } = toRefs(data);

// 预填筛选条件，避免 onMounted 二次请求
const route = useRoute();
const { title } = route.query as Record<string, string>;
if (title) {
  data.paramsSearch.title = title;
}

// 获取权限
const permissions = usePermissionStoreHook().permissions;
const permissionList = computed(() => {
  return {
    addBtn: permissions["pms:workflow:add"] ? true : false,
    delBtn: permissions["pms:workflow:del"] ? true : false,
    editBtn: permissions["pms:workflow:edit"] ? true : false,
    viewBtn: permissions["pms:workflow:get"] ? true : false
  };
});
/**
 * 分页加载数据
 */
function getPageF(page, params?: any) {
  tableLoading.value = true;
  getMyProcessList(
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
  reviewDrawerRef.value?.openDrawer({ data, drawerType: "my" });
}
</script>

<style scoped lang="scss"></style>
