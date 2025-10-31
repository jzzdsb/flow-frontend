<!--
  - Copyright (C) 2024
  - All rights reserved, Designed By GcbdNovaX
  - 注意：
  - 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
  - 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
  - 一经发现盗用、分享等行为，将追究法律责任，后果自负
-->
<template>
  <div class="error500">
    <div class="error500-body-con">
      <el-card class="box-card">
        <div class="error500-body-con-title">
          5
          <span class="error500-0-span">
            <i class="icon-debug" />
          </span>
          <span class="error500-0-span">
            <i class="icon-debug" />
          </span>
        </div>
        <p class="error500-body-con-message">Oops! the server is wrong</p>
        <div class="error500-btn-con">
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
  name: "Error500",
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
@keyframes error500animation {
  0% {
    transform: rotateZ(0deg);
  }

  20% {
    transform: rotateZ(-10deg);
  }

  40% {
    transform: rotateZ(5deg);
  }

  60% {
    transform: rotateZ(-5deg);
  }

  80% {
    transform: rotateZ(10deg);
  }

  100% {
    transform: rotateZ(0deg);
  }
}

.error500 {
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

      .error500-0-span {
        position: relative;
        display: inline-block;
        width: 170px;
        height: 170px;
        margin-right: 10px;
        color: #ed3f14;
        border: 20px solid #ed3f14;
        border-radius: 50%;

        i {
          position: absolute;
          bottom: -43px;
          left: 20px;
          display: inline-block;
          font-size: 120px !important;
          transform-origin: center bottom;
          animation: error500animation 3s ease 0s infinite alternate;
        }
      }
    }

    &-message {
      display: block;
      font-size: 30px;
      font-weight: 500;
      color: #dddde2;
      text-align: center;
      letter-spacing: 4px;
    }
  }

  &-btn-con {
    padding: 20px 0;
    margin-bottom: 40px;
    text-align: center;
  }
}
</style>
