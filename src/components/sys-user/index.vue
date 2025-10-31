<!--
  - Copyright (C) 2024
  - All rights reserved, Designed By GcbdNovaX
  - 注意：
  - 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
  - 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
  - 一经发现盗用、分享等行为，将追究法律责任，后果自负
-->
<!-- 后台用户 信息资料 -->
<template>
  <div v-if="!setSlot">
    <div class="flex-c">
      <el-avatar
        v-if="headimgUrl || (userInfo && userInfo.headimgUrl)"
        :src="headimgUrl || userInfo.headimgUrl"
        :size="45"
        class="mr-1"
      />
      <div>
        <div v-if="userInfo && userInfo.nickName" class="flex items-center">
          <span> {{ $t("mall.userinfo.nickName") }}:</span>
          <el-button link type="primary" @click="showUserInfo"
            >{{ userInfo ? userInfo.nickName : nickName || userId }}
          </el-button>
        </div>
        <div v-if="userInfo && userInfo.userCode" class="flex-c justify-start">
          <el-text>
            {{ $t("mall.shopuser.username") }}: {{ userInfo.userCode }}</el-text
          >
        </div>
        <div v-else class="flex-c justify-start" @click="showUserInfo">
          <el-button link>
            <el-icon><UserFilled /></el-icon>{{ userId }}</el-button
          >
        </div>
      </div>
    </div>
  </div>
  <div v-else style="display: inline-block" @click="showUserInfo">
    <slot />
  </div>
  <el-dialog
    v-model="dialogVisibleUserDetail"
    :title="$t('commons.userDetails')"
    :append-to-body="true"
    width="66%"
  >
    <div v-if="dialogVisibleUserDetail" style="position: relative">
      <avue-form v-model="userInfoValue" :option="tableOptionUser" />
    </div>
  </el-dialog>
</template>
<script lang="ts" setup name="SysUser">
/**
 * @description:  后台用户 组件,显示用户头像,昵称,用户名,点用户昵称可查看用户详情
 */
import { getObj as getObjUser, getPage } from "@/api/upms/user";
import { tableOptionDetail as tableOptionUser } from "@/const/crud/upms/user";
import { getCurrentInstance, ref } from "vue";
const { proxy } = getCurrentInstance();

const props = defineProps({
  /**
   * 用户id
   */
  userId: {
    type: [String, Number]
  },
  /**
   * 用户昵称
   */
  nickName: {
    type: String
  },
  /**
   * 用户头像
   */
  headimgUrl: {
    type: String
  },
  /**
   * 显示自定义内容
   */
  setSlot: {
    type: Boolean,
    default: false
  },
  /**
   * 用户对象
   */
  userInfo: {
    default: () => {
      return {};
    },
    type: Object
  }
});
const dialogVisibleUserDetail = ref(false);
const userInfoValue = ref(props.userInfo);

function showUserInfo() {
  dialogVisibleUserDetail.value = true;
  if (props.userId) {
    getObjUser(props.userId).then(res => {
      if (res.data) {
        userInfoValue.value = res.data;
      } else {
        userInfoValue.value = {};
        proxy.$message.error(proxy.$t("commons.notFoundUser"));
      }
    });
    // getPage({ size: 1, id: props.userId }).then(res => {
    //   if (res.data) {
    //     userInfoValue.value = res.data?.records?.[0];
    //   } else {
    //     userInfoValue.value = {};
    //     proxy.$message.error(proxy.$t("commons.notFoundUser"));
    //   }
    // });
  }
}
</script>
