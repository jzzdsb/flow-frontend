<template>
  <div>
    <el-card header="风险预警" shadow="never" class="mt-4">
      <template #header>
        <span class="font-bold">风险预警</span>
        <el-button link type="primary" class="float-right">全部风险</el-button>
      </template>
      <div class="flex flex-row justify-between items-center">
        <div class="flex flex-row">
          <el-image :src="riskWarning" class="w-12 h-12" />
          <div class="flex flex-col justify-center items-start ml-2">
            <span>项目风险</span>
            <span class="text-xs text-gray-400">当前存在项目风险</span>
          </div>
        </div>
        <div class="mr-6">
          <span class="text-3xl font-bold">14</span>
          <span>个</span>
        </div>
      </div>
      <avue-crud :data="riskData" :option="riskOption" />
    </el-card>
  </div>
</template>
<script lang="ts" setup>
import { ref } from "vue";
import { riskData, riskColumns } from "../data";
import riskWarning from "@/assets/pms/icon/risk-warning.png";

const riskOption = ref({
  border: true,
  align: "center",
  menuAlign: "center",
  menu: false,
  refreshBtn: false,
  columnBtn: false,
  addBtn: false,
  gridBtn: false,
  column: riskColumns
});
</script>

<style scoped></style>
