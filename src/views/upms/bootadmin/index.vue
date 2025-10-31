<!--
  - Copyright (C) 2024
  - All rights reserved, Designed By GcbdNovaX
  - 注意：
  - 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
  - 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
  - 一经发现盗用、分享等行为，将追究法律责任，后果自负
-->
<template>
  <div style="width: 100%; text-align: center; background-color: white">
    <el-alert
      title="spring boot admin后台已在新窗口打开（为演示方便，跳转地址为我们服务器，开发时换成自己实际IP地址即可），以下为内容截图"
      type="warning"
      center
      show-icon
      :closable="false"
    />
    <p>
      <el-image
        src="https://joolun-blog.oss-cn-zhangjiakou.aliyuncs.com/git/20210120131141.png"
        style="width: 80%"
      />
    </p>
    <p>
      <el-image
        src="https://joolun-blog.oss-cn-zhangjiakou.aliyuncs.com/git/20210120131226.png"
        style="width: 80%"
      />
    </p>
  </div>
</template>
<script lang="ts">
import { reactive, toRefs } from "vue";
export default {
  setup() {
    const data = reactive({});

    // (() => {
    //   const url = "http://39.103.149.201:7009/";
    //   window.open(url, "_blank");
    // })();

    return { ...toRefs(data) };
  }
};
</script>
