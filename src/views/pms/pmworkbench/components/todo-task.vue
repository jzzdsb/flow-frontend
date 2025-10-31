<template>
  <div>
    <el-card
      header="待办任务"
      shadow="never"
      header-class="font-bold"
      class="mt-4"
    >
      <el-tabs v-model="taskTabName" @tab-click="handleTaskTabClick">
        <el-tab-pane label="项目任务" name="task">
          <avue-crud :data="taskData" :option="taskOption" />
        </el-tab-pane>
        <el-tab-pane label="流程审批" name="approval">
          <avue-crud :data="approvalData" :option="approvalOption" />
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>
<script lang="ts" setup>
import { ref } from "vue";
import type { TabsPaneContext } from "element-plus";
import { taskColumns, taskData, approvalColumns, approvalData } from "../data";
// --------------------待办任务---------------------
const taskTabName = ref("task");
const handleTaskTabClick = (tab: TabsPaneContext, event: Event) => {
  console.log(tab, event);
};

const taskOption = ref({
  border: true,
  align: "center",
  menuAlign: "center",
  menu: false,
  refreshBtn: false,
  columnBtn: false,
  addBtn: false,
  gridBtn: false,
  column: taskColumns
});
const approvalOption = ref({
  border: true,
  align: "center",
  menuAlign: "center",
  menu: false,
  refreshBtn: false,
  columnBtn: false,
  addBtn: false,
  gridBtn: false,
  column: approvalColumns
});
</script>

<style scoped></style>
