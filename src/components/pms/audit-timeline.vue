<template>
  <div>
    <span class="font-bold">{{ title }}</span>
    <el-divider />
    <el-timeline>
      <el-timeline-item
        v-for="(node, index) in timelines"
        :key="index"
        icon="el-icon-check"
        type="primary"
        size="large"
        :hollow="index !== 1"
      >
        <div class="flex flex-col justify-around items-start h-24">
          <span class="font-bold"> {{ node.taskName }}</span>
          <div>
            <span v-if="node.organId" class="mr-2">{{ node.organId }}</span>
            <span>
              {{ node.creatorId }}
            </span>
          </div>
          <span>
            {{ node.createTime }}
          </span>
        </div>
      </el-timeline-item>
    </el-timeline>
  </div>
</template>
<script lang="ts" setup>
interface Timeline {
  taskName: string;
  creatorId: string;
  createTime: string;
  organId?: string;
}
const props = withDefaults(
  defineProps<{
    title?: string;
    timelines?: Timeline[];
  }>(),
  {
    title: "审批记录",
    timeline: () => []
  }
);
</script>

<style scoped></style>
