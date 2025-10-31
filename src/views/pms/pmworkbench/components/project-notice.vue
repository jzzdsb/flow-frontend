<template>
  <div>
    <el-card
      header="通知公告"
      shadow="never"
      header-class="font-bold"
      class="mt-4"
    >
      <el-timeline style="max-width: 600px">
        <el-timeline-item
          v-for="(activity, index) in activities"
          :key="index"
          :timestamp="activity.timestamp"
        >
          {{ activity.content }}
        </el-timeline-item>
      </el-timeline>
    </el-card>
  </div>
</template>
<script lang="ts" setup>
const activities = [
  {
    content: "Event start",
    timestamp: "2018-04-15"
  },
  {
    content: "Approved",
    timestamp: "2018-04-13"
  },
  {
    content: "Success",
    timestamp: "2018-04-11"
  }
];
</script>

<style scoped></style>
