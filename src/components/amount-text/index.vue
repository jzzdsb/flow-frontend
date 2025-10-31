<!--
  - Copyright (C) 2024
  - All rights reserved, Designed By GcbdNovaX
  - 注意：
  - 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
  - 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
  - 一经发现盗用、分享等行为，将追究法律责任，后果自负
-->
<!--金额显示组件-->
<template>
  <span
    class="jl-amount jl-text-price"
    :class="amountClass"
    :style="{ color: color }"
  >
    {{ priceToThousands(Number(amount), { digit: digit }) }}
  </span>
</template>
<script lang="ts">
// noinspection TypeScriptCheckImport
import { priceToThousands } from "@pureadmin/utils";
import { type PropType, computed } from "vue";

export default {
  props: {
    /**
     * @description 显示金额
     */
    amount: {
      type: [Number, String],
      default: 0
    },
    /**
     * @description 显示小数位数 默认2
     */
    digit: {
      type: Number,
      default: 2
    },
    /**
     * @description 显示大小 xs xxs sm md lg xl xxl
     */
    size: {
      type: String as PropType<"xxs" | "xs" | "sm" | "md" | "lg" | "xl" | "xxl">
    },
    /**
     * @description 显示颜色
     */
    color: {
      type: String,
      default: ""
    },
    b: {
      type: Boolean,
      default: true
    }
  },
  setup(props) {
    const amountClass = computed(() => {
      return {
        "jl-amount-xxs": props.size === "xxs",
        "jl-amount-xs": props.size === "xs",
        "jl-amount-sm": props.size === "sm",
        "jl-amount-md": props.size === "md",
        "jl-amount-lg": props.size === "lg",
        "jl-amount-xl": props.size === "xl",
        "jl-amount-xxl": props.size === "xxl",
        "jl-amount-b": props.b === true
      };
    });
    return {
      amountClass,
      priceToThousands
    };
  }
};
</script>
