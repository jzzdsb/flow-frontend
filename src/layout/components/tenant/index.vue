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
    <el-drawer
      v-model="visible"
      size="100%"
      :before-close="beforeClose"
      :append-to-body="true"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <el-row justify="center">
        <BuyTenantPackage :showHome="true" />
      </el-row>
    </el-drawer>
  </div>
</template>
<script lang="ts">
/**
 * @description 租户到期日期管理
 */

import dayjs from "dayjs";
import { getCurrentInstance, onMounted, reactive, toRefs, watch } from "vue";
import BuyTenantPackage from "@/views/upms/tenant/buypackage/index.vue";
import { useUserStoreHook } from "@/store/modules/user";
import { ElNotification } from "element-plus";
export default {
  components: {
    BuyTenantPackage
  },
  setup() {
    const data = reactive({
      tenantInfoMy: {
        id: "",
        name: "",
        expireTime: "",
        status: 0 // 0 未到期 1 已到期
      } as any,
      visible: false,
      expireTimeDayMy: undefined
    });
    onMounted(() => {
      watch(
        () => useUserStoreHook().tenantInfo,
        () => {
          //监听租户到期信息是否被修动
          getMyTenantF();
        },
        { immediate: true }
      );
    });

    // 获取用户信息
    const userInfo = useUserStoreHook().userInfo;
    // 获取当前租户信息
    async function getMyTenantF() {
      data.tenantInfoMy = await useUserStoreHook().getTenantInfo();
      // 到期天数
      if (data.tenantInfoMy) {
        data.expireTimeDayMy = dayjs(data.tenantInfoMy.expireTime).diff(
          dayjs(),
          "second"
        );
      }

      // 关闭租户到期提醒
      // if (data.expireTimeDayMy < 0) {
      //   //如果不是系统管理员，则弹出续期弹窗
      //   if (userInfo.type != "-1") {
      //     data.visible = true;
      //   } else {
      //     proxy.$notify({
      //       title: proxy.$t("layout.expirationReminder"),
      //       dangerouslyUseHTMLString: true,
      //       duration: 0,
      //       message: proxy.$t("layout.mallExpired"),
      //       type: "warning",
      //       onClick: () => {
      //         handleClick();
      //         //关闭弹窗
      //         ElNotification.closeAll();
      //       }
      //     });
      //   }
      // } else if (data.expireTimeDayMy == 0) {
      //   proxy.$notify({
      //     title: proxy.$t("layout.expirationReminder"),
      //     dangerouslyUseHTMLString: true,
      //     duration: 0,
      //     message: proxy.$t("layout.mallExpiring"),
      //     type: "warning",
      //     onClick: () => {
      //       handleClick();
      //       //关闭弹窗
      //       ElNotification.closeAll();
      //     }
      //   });
      // }
    }
    const { proxy } = getCurrentInstance();
    // 点击前往续期页面
    function handleClick() {
      data.visible = false;
      proxy.$router.push({
        path: "/sys/tenantform",
        query: {
          buypackage: true
        } as any
      });
    }
    // 关闭弹窗
    function beforeClose() {
      // 提醒用户关闭弹窗
      // 如果充值成功则刷新，否则退出
      proxy
        .$confirm(proxy.$t("layout.rechargeSuccess"), proxy.$t("commons.tip"), {
          confirmButtonText: proxy.$t("commons.confirm"),
          cancelButtonText: proxy.$t("commons.exit"),
          type: "warning"
        })
        .then(function () {
          // 提示刷新
          proxy.$message({
            showClose: true,
            message: proxy.$t("upms.tenant.paymentSuccess"),
            type: "success"
          });
          // 刷新页面
          // window.location.reload();
          window.location.href = "/";
        })
        .catch(function () {
          // 退出页面
          useUserStoreHook().logOut();
        });
    }
    return {
      ...toRefs(data),
      beforeClose,
      handleClick
    };
  }
};
</script>
