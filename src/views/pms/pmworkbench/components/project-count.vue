<template>
  <div class="mt-1">
    <el-row :gutter="20">
      <el-col v-for="item in cardsConfig" :key="item.key" :span="6">
        <el-card shadow="never">
          <div class="h-28 flex flex-col justify-around">
            <span>{{ item.label }}</span>
            <div>
              <span class="text-4xl font-bold">{{ item.value }}</span>
              <span class="text-sm text-gray-500 ml-1">{{ item.unit }}</span>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>
<script lang="ts" setup>
import { ref } from "vue";

const cardsConfig = ref([
  {
    label: "已立项项目",
    value: 120,
    unit: "个",
    key: "projectApproved"
  },
  {
    label: "未启动项目",
    value: 120,
    unit: "个",
    key: "projectNotStarted"
  },
  {
    label: "进行中项目",
    value: 120,
    unit: "个",
    key: "projectInProgress"
  },
  {
    label: "已验收项目",
    value: 120,
    unit: "个",
    key: "projectAccepted"
  }
]);

function getCardsData() {
  setTimeout(() => {
    const data = {
      projectApproved: 120,
      projectNotStarted: 120,
      projectInProgress: 120,
      projectAccepted: 120
    };
    cardsConfig.value.forEach(item => {
      item.value = data[item.key] || 0;
    });
  });
}
getCardsData();
</script>

<style scoped></style>
