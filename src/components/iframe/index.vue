<!--
  - Copyright (C) 2024
  - All rights reserved, Designed By GcbdNovaX
  - 注意：
  - 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
  - 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
  - 一经发现盗用、分享等行为，将追究法律责任，后果自负
-->
<template>
  <basic-container>
    <iframe :src="src" class="iframe" ref="iframeRef" />
  </basic-container>
</template>

<script lang="ts">
/**
 *  该组件主要用于页面上使用
 */
import NProgress from "nprogress"; // progress bar
import "nprogress/nprogress.css";
import { onMounted, ref } from "vue"; // progress bar style
export default {
  name: "AvueIframe",
  props: {
    src: {
      type: String
    }
  },
  setup() {
    NProgress.configure({ showSpinner: false });
    onMounted(() => {
      load();
    });
    const iframeRef = ref(null);
    // 显示等待框
    function show() {
      NProgress.start();
    }
    // 隐藏等待狂
    function hide() {
      NProgress.done();
    }
    // 加载组件
    function load() {
      show();
      //超时3s自动隐藏等待狂，加强用户体验
      let time = 3;
      const timeFunc = setInterval(() => {
        time--;
        if (time == 0) {
          hide();
          clearInterval(timeFunc);
        }
      }, 1000);
      iframeInit();
    }
    //iframe窗口初始化
    function iframeInit() {
      const iframe = iframeRef;
      const clientHeight = document.documentElement.clientHeight - 150;
      if (!iframe.value) return;
      iframe.value.style.height = `${clientHeight}px`;
      if (iframe.value.attachEvent) {
        iframe.value.attachEvent("onload", () => {
          hide();
        });
      } else {
        iframe.value.onload = () => {
          hide();
        };
      }
    }
    return { iframeRef, show, hide, load };
  }
};
</script>

<style lang="scss">
.iframe {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border: 0;
}
</style>
