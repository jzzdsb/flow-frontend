<!--
 * @Author: vic
 * @Date: 2025-10-17 11:00:25
 * @LastEditors: vic
 * @LastEditTime: 2025-10-17 11:30:11
 * @Description:
-->
<template>
  <div class="review-entry-container">
    <ReviewDrawer ref="reviewDrawerRef" />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import ReviewDrawer from "./components/review-drawer.vue";

const route = useRoute();
const reviewDrawerRef = ref<InstanceType<typeof ReviewDrawer>>();

onMounted(() => {
  const { taskId, processInstanceId, processDefinitionKey, type } = route.query as Record<string, string>;
  reviewDrawerRef.value?.openDrawer({
    data: {
      taskId,
      processInstanceId,
      processDefinitionKey
    },
    drawerType: (type as "todo" | "my") || "todo"
  });
});
</script>

<style scoped>
.review-entry-container {
  width: 100%;
  height: 100vh;
}
</style>
