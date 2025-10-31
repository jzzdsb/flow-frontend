<template>
  <div>
    <basic-container>
      <avue-crud
        ref="crud"
        v-model:page="page"
        :data="tableData"
        :permission="permissionList"
        :table-loading="tableLoading"
        :option="tableOption"
        @on-load="getPageF"
        @refresh-change="refreshChange"
        @sort-change="sortChange"
        @search-change="searchChange"
      >
        <template #menu-left>
          <el-button type="primary" @click="openDrawer">新增</el-button>
        </template>
        <template #menu="{ row, size }">
          <el-button
            type="primary"
            :text="true"
            :size="size"
            @click="openDrawer(row)"
          >
            设计
          </el-button>
          <el-button
            :text="true"
            :size="size"
            :type="row.enable ? 'warning' : 'success'"
            @click="handleSuspend(row)"
          >
            {{ row.enable ? "挂起" : "激活" }}
          </el-button>
          <el-button
            v-if="!row.enable"
            type="danger"
            :text="true"
            :size="size"
            @click="handleDel(row)"
          >
            删除
          </el-button>
        </template>
      </avue-crud>
      <FlowDrawer ref="flowDrawerRef" @refresh="refreshChange" />
    </basic-container>
  </div>
</template>
<script setup lang="ts">
import { useTemplateRef, toRefs, computed, reactive } from "vue";
import { tableOption } from "./data";
import { getModelPage, deleteModel, deployModel } from "@/api/upms/workflow";
import { filterForm } from "@/utils/gcbd-util";
import { usePermissionStoreHook } from "@/store/modules/permission";
import FlowDrawer from "./components/flow-drawer.vue";
import { ElMessageBox } from "element-plus";

const data = reactive({
  tableData: [],
  paramsSearch: {},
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
  getModelPage(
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

/** 删除 */
function handleDel(row: Recordable) {
  ElMessageBox.confirm("此操作将永久删除该记录, 是否继续?", "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning"
  }).then(() => {
    deleteModel(row.id).then(() => {
      refreshChange();
    });
  });
}
/** 挂起 */
function handleSuspend(row: Recordable) {
  const enable = !!row.enable ? 0 : 1; // 0/1 挂起/激活
  deployModel(row.id, enable).then(() => {
    refreshChange();
  });
}
//--------------------流程设计抽屉---------------------
const flowDrawerRef =
  useTemplateRef<InstanceType<typeof FlowDrawer>>("flowDrawerRef");
function openDrawer(row?: Recordable) {
  flowDrawerRef.value?.openDrawer({ code: row?.code });
}
</script>

<style scoped lang="scss"></style>
