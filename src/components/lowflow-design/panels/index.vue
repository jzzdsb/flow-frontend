<script setup lang="ts">
import { ClickOutside as vClickOutside } from "element-plus";
import { ref, type Component } from "vue";
import Start from "./StartPanel.vue";
import Approval from "./ApprovalPanel.vue";
import Cc from "./CcPanel.vue";
import Timer from "./TimerPanel.vue";
import Notify from "./NotifyPanel.vue";
import Service from "./ServicePanel.vue";
import Condition from "./ConditionPanel.vue";
import End from "./EndPanel.vue";
import type { FlowNode } from "../nodes/type";

defineProps<{
  activeData: FlowNode;
}>();
const penalVisible = defineModel<boolean>({ required: true });
const panels: Recordable<Component> = {
  start: Start,
  approval: Approval,
  cc: Cc,
  timer: Timer,
  notify: Notify,
  service: Service,
  condition: Condition,
  end: End
};
const showInput = ref(false);
const onClickOutside = () => {
  if (showInput.value) {
    showInput.value = false;
  }
};
</script>

<template>
  <el-drawer v-model="penalVisible" size="35%">
    <template #header="{ titleId, titleClass }">
      <span :id="titleId" :class="titleClass">
        <el-input
          v-show="showInput"
          v-model="activeData.name"
          v-click-outside="onClickOutside"
          maxlength="30"
          @blur="onClickOutside"
        />
        <el-link v-show="!showInput" icon="EditPen" @click="showInput = true">
          {{ activeData?.name || "节点配置" }}
        </el-link>
      </span>
    </template>
    <component :is="panels[activeData.type]" :activeData="activeData" />
  </el-drawer>
</template>

<style scoped lang="scss">
:deep(.el-tabs__content) {
  margin-top: 10px;
}
</style>
