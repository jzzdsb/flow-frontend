<!--
  - Copyright (C) 2024
  - All rights reserved, Designed By GcbdNovaX
  - 注意：
  - 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
  - 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
  - 一经发现盗用、分享等行为，将追究法律责任，后果自负
-->
<template>
  <div
    class="basic-container"
    :style="styleName"
    :class="{ 'basic-container--block': block }"
  >
    <!--    <el-card style="box-shadow: none; min-height: calc(100vh - 178px)">-->
    <el-card style="box-shadow: none">
      <slot />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
defineOptions({
  name: "BasicContainer"
});
const props = defineProps({
  background: { type: String },
  block: {
    type: Boolean,
    default: false
  }
});
const styleName = computed(() => {
  return {
    background: props.background
  };
});
</script>

<style lang="scss">
.basic-container {
  background-color: #fff;
  padding: 4px 15px;

  .el-card {
    border: 0 !important;
    border-radius: 0 !important;
  }

  .el-card__body {
    padding: 0;
    height: 100%;
  }

  &--block {
    height: 100%;

    .basic-container__card {
      height: 100%;
    }
  }

  .basic-container__card {
    height: 100%;

    .el-card__body {
      height: 100%;
    }
  }

  &__card {
    --el-card-border-color: #fff;
    --el-card-border-radius: 0;
    --el-card-padding: 0;

    width: 100%;
  }

  &:first-child {
    // padding-top: 0;
  }
}

::-webkit-scrollbar {
  display: none;
}
</style>
