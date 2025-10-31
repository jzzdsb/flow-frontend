<template>
  <el-dialog
    v-model="visibleShow"
    :width="width"
    :fullscreen="fullScreenShow"
    align-center
    :draggable="true"
    :style="{ 'max-height': maxHeight }"
    :class="{
      'dialog-container': true,
      'having-padding': !noPadding,
      'not-padding': noPadding
    }"
    @close="closePage(false)"
  >
    <template #header>
      <div class="header-style">
        <div class="header-style-content">
          <span class="header-style-title">{{ title }}</span>
          <el-button
            text
            :icon="fullScreenShow ? 'CopyDocument' : 'FullScreen'"
            @click="emits('fullChange', !fullScreenShow)"
          ></el-button>
        </div>
      </div>
    </template>
    <div class="dialog-content-body-form">
      <slot></slot>
    </div>
    <template #footer>
      <el-button v-if="cancelShow" style="width: 10em" @click="closePage(false)"
        >取消</el-button
      >
      <slot name="btnBottom"> </slot>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, defineProps, defineEmits, watch } from "vue";

const props = defineProps({
  dialogShow: Boolean,
  fullScreenShow: Boolean,
  title: String,
  width: {
    type: String,
    default: "60%"
  },
  maxHeight: {
    type: String,
    default: "calc(100% - 200px)"
  },
  cancelShow: {
    type: Boolean,
    default: true
  },
  noPadding: Boolean
});
const emits = defineEmits(["fullChange", "cancel"]);
const visibleShow = ref(false);

watch(
  () => props.dialogShow,
  (newV, oldV) => {
    visibleShow.value = props.dialogShow;
  },
  { immediate: true }
);

function closePage(show) {
  visibleShow.value = show;
  emits("cancel", false);
}
</script>
<style>
.header-style {
  padding: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.header-style-content {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header-style-icon {
  position: absolute;
  right: 25px;
  z-index: 1;
}

.header-style-title {
  color: rgba(0, 0, 0, 0.85);
  font-weight: 500;
  font-size: 18px;
  word-wrap: break-word;
  line-height: 24px;
}

.dialog-content-body .dialog-content-body-form {
  position: relative;
  margin: 0 auto;
  box-sizing: border-box;
}

.dialog-container .el-dialog__footer {
  z-index: 2;
  display: block;
  padding: 10px 16px;
  box-sizing: border-box;
  border-top: 1px solid #f0f0f0;
  width: 100%;
  position: absolute;
  left: 0;
  bottom: 0;
  background-color: #fff;
  text-align: right;
}

.dialog-container .el-dialog__header {
  padding-bottom: 0 !important;
}

.dialog-container {
  position: relative;
  min-height: 180px !important;
  max-width: calc(100% - 100px);
  display: flex;
  padding: 0;
  flex-direction: column;
}
</style>
