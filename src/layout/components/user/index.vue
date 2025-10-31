<!--
  - Copyright (C) 2024
  - All rights reserved, Designed By GcbdNovaX
  - 注意：
  - 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
  - 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
  - 一经发现盗用、分享等行为，将追究法律责任，后果自负
-->
<template>
  <!-- 退出登录 -->
  <el-dropdown trigger="click">
    <span
      class="el-dropdown-link navbar-bg-hover select-none flex items-center"
    >
      <div v-if="avatar">
        <el-avatar :size="28" :src="avatar" :style="avatarsStyle" />
      </div>
      <div v-if="username" class="dark:text-white">{{ username }}</div>
    </span>
    <template #dropdown>
      <el-dropdown-menu class="logout">
        <el-dropdown-item>
          <router-link to="/info/index">
            <el-icon><User /></el-icon
            >{{ $t("buttons.personalCenter") }}</router-link
          >
        </el-dropdown-item>
        <el-dropdown-item @click="showMenuTree">
          <el-icon><Medal /></el-icon>{{ $t("buttons.myAuthority") }}
        </el-dropdown-item>
        <el-dropdown-item @click="logout">
          <el-icon><SwitchButton /></el-icon>
          {{ $t("buttons.hsLoginOut") }}
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
  <el-dialog :title="$t('layout.myPermissions')" v-model="dialogMenuTree">
    <el-tree
      :data="menuTree"
      node-key="id"
      highlight-current
      ref="menuTreeRef"
    />
  </el-dialog>
</template>
<script setup lang="ts">
import { useNav } from "@/layout/hooks/useNav";
import { fetchMenuTree } from "@/api/upms/menu";
import { computed, ref } from "vue";
import { useUserStoreHook } from "@/store/modules/user";
const { logout, username, avatarsStyle } = useNav();
const dialogMenuTree = ref(false);
const menuTree = ref([]);
const userInfo = computed(() => {
  return useUserStoreHook()?.userInfo;
});
const avatar = computed(() => {
  return userInfo.value.avatar;
});
function showMenuTree() {
  fetchMenuTree().then(response => {
    menuTree.value = response.data ?? [];
    dialogMenuTree.value = true;
  });
}
</script>
