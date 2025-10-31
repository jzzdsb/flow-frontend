<template>
  <div>
    <el-card
      header="统计分析"
      shadow="never"
      header-class="font-bold"
      class="mt-4"
    >
      <el-row>
        <el-col :span="12">
          <p class="border-l-4 border-blue-600 pl-2">类型统计分布</p>
          <div ref="typeAnalysisRef" class="w-full h-80" />
        </el-col>
        <el-col :span="12">
          <p class="border-l-4 border-blue-600 pl-2">回款趋势分析</p>
          <div ref="trendAnalysisRef" class="w-full h-80" />
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>
<script lang="ts" setup>
import { nextTick, useTemplateRef } from "vue";
import { useLineChart, usePieChart } from "../data";
// --------------------统计分析---------------------
const typeAnalysisRef = useTemplateRef<HTMLElement>("typeAnalysisRef");
const trendAnalysisRef = useTemplateRef<HTMLElement>("trendAnalysisRef");
function initChart() {
  useLineChart(trendAnalysisRef);
  usePieChart(typeAnalysisRef);
}
nextTick(initChart);
</script>

<style scoped></style>
