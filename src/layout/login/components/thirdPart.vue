<template>
  <el-form-item>
    <el-divider>
      <p class="text-gray-500 text-xs">{{ $t("login.thirdLogin") }}</p>
    </el-divider>
    <div class="w-full flex justify-evenly">
      <span
        v-for="(item, index) in thirdParty"
        :key="index"
        :title="$t(item.title)"
        @click="thirdPartLogin(item.name)"
      >
        <IconifyIconOnline
          :icon="`ri:${item.icon}-fill`"
          width="20"
          class="cursor-pointer text-gray-500 hover:text-blue-400"
        />
      </span>
    </div>
  </el-form-item>
</template>
<script setup lang="ts">
import { useI18n } from "@/locales/setupI18n";
const { $t } = useI18n();
import { thirdParty } from "../utils/enums";
import { thirdPartLogin } from "@/layout/login/utils/thirdPart";
import { useRoute } from "vue-router";
import { watch } from "vue";
import { useUserStoreHook } from "@/store/modules/user";
import { goFirstPage, initRouter } from "@/router/utils";
import { message } from "@/utils/message";
const route = useRoute();
watch(
  () => route.path,
  () => {
    const params = route.query;
    if (params.type && params.code) {
      useUserStoreHook()
        .loginByThirdParty({
          type: params.type,
          code: params.code,
          redirectUri: params.redirectUri
        })
        .then(res => {
          if (res) {
            useUserStoreHook().SET_CURRENTPAGE(0);
            // 初始化路由
            initRouter().then(() => {
              goFirstPage(true);
              message($t("layout.loginSuccess"), { type: "success" });
            });
          }
        });
    }
  },
  {
    immediate: true,
    deep: true
  }
);
</script>
