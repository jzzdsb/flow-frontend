<!--
  - Copyright (C) 2024
  - All rights reserved, Designed By GcbdNovaX
  - 注意：
  - 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
  - 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
  - 一经发现盗用、分享等行为，将追究法律责任，后果自负
-->
<template>
  <div class="error404">
    <div class="error404-body-con">
      <el-card class="box-card">
        <div class="error404-body-con-title">4 <span>0</span>4</div>
        <p class="error404-body-con-message">
          YOU&nbsp;&nbsp;LOOK&nbsp;&nbsp;LOST
        </p>
        <div class="error404-btn-con">
          <el-button
            @click="goHome"
            size="large"
            style="width: 200px"
            type="primary"
            text
            >{{ $t("components.errorpage.returnHome") }}</el-button
          >
          <el-button
            @click="backPage"
            size="large"
            style="width: 200px; margin-left: 40px"
            type="primary"
            >{{ $t("components.errorpage.returnPrevious") }}</el-button
          >
        </div>
      </el-card>
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: "Error404",
  methods: {
    backPage() {
      this.$router.go(-1);
    },
    goHome() {
      this.$router.push({
        path: "/"
      });
    }
  }
};
</script>

<style lang="scss" scoped>
@keyframes error404animation {
  0% {
    transform: rotateZ(0deg);
  }

  20% {
    transform: rotateZ(-60deg);
  }

  40% {
    transform: rotateZ(-10deg);
  }

  60% {
    transform: rotateZ(50deg);
  }

  80% {
    transform: rotateZ(-20deg);
  }

  100% {
    transform: rotateZ(0deg);
  }
}

.error404 {
  &-body-con {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 700px;
    height: 500px;
    transform: translate(-50%, -50%);

    &-title {
      height: 260px;
      margin-top: 40px;
      font-size: 240px;
      font-weight: 700;
      line-height: 260px;
      color: #2d8cf0;
      text-align: center;

      span {
        display: inline-block;
        font-size: 230px;
        color: #19be6b;
        animation: error404animation 3s ease 0s infinite alternate;
      }
    }

    &-message {
      display: block;
      font-size: 30px;
      font-weight: 500;
      color: #dddde2;
      text-align: center;
      letter-spacing: 12px;
    }
  }

  &-btn-con {
    padding: 20px 0;
    margin-bottom: 40px;
    text-align: center;
  }
}
</style>
