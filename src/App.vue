<!--
 * @Author: vic
 * @Date: 2025-07-04 15:55:50
 * @LastEditors: vic
 * @LastEditTime: 2025-07-25 16:30:27
 * @Description:
-->
<template>
  <el-config-provider :locale="currentLocale">
    <router-view />
  </el-config-provider>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { checkVersion } from "version-rocket";
import { ElConfigProvider } from "element-plus";
import en from "element-plus/es/locale/lang/en";
import zhCn from "element-plus/es/locale/lang/zh-cn";
import plusEn from "@/locales/lang/en";
import plusZhCn from "@/locales/lang/zh-CN";

export default defineComponent({
  name: "app",
  components: {
    [ElConfigProvider.name]: ElConfigProvider
  },
  computed: {
    currentLocale() {
      // @ts-ignore
      return this.$storage.locale?.locale === "zh-CN"
        ? { ...zhCn, ...plusZhCn }
        : { ...en, ...plusEn };
    }
  },
  beforeCreate() {
  }
});
</script>
