<!--
  - Copyright (C) 2024
  - All rights reserved, Designed By GcbdNovaX
  - 注意：
  - 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
  - 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
  - 一经发现盗用、分享等行为，将追究法律责任，后果自负
-->
<template>
  <div>
    <IFrame :src="src" />
  </div>
</template>
<script lang="ts">
import { getCurrentInstance, reactive, toRefs } from "vue";
import IFrame from "@/components/iframe/index.vue";
export default {
  components: { IFrame },
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      src: "",
      height: document.documentElement.clientHeight - 94.5 + "px;",
      loading: true
    });
    (() => {
      const src =
        window.location.href.replace("/#" + proxy.$route.path, "") +
        "/doc.html";
      data.src = src;
    })();
    return { ...toRefs(data) };
  }
};
</script>
