<template>
  <div>
    <el-card
      header="项目列表"
      shadow="never"
      header-class="font-bold"
      class="mt-4"
    >
      <el-tabs v-model="projectTabName" @tab-click="handleProjectTabClick">
        <el-tab-pane label="我负责的" name="headup" />
        <el-tab-pane label="我关注的" name="follow" />
        <el-tab-pane label="我参与的" name="participate" />
      </el-tabs>
      <avue-crud :data="projectData" :option="projectOption" />
    </el-card>
  </div>
</template>
<script lang="ts" setup>
import { ref, reactive } from "vue";
import type { TabsPaneContext } from "element-plus";
import { projectColumns, projectData } from "../data";
const projectTabName = ref("headup");
const handleProjectTabClick = (tab: TabsPaneContext, event: Event) => {
  console.log(tab, event);
};

const projectOption = ref({
  border: true,
  align: "center",
  menuAlign: "center",
  menu: false,
  refreshBtn: false,
  columnBtn: false,
  addBtn: false,
  gridBtn: false,
  column: projectColumns
});
</script>

<style scoped></style>
