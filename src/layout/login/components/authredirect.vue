<!--第三方登陆授权验证-->
<template>
  <div />
</template>

<script lang="ts">
import { useRoute } from "vue-router";
import { adminUrl, env } from "@/config/env";
import { http } from "@/utils/http";

export default {
  name: "authredirect",
  setup() {
    const route = useRoute();
    const params = route.query;
    const url = window.location.href;
    let redirectUri = encodeURIComponent(
      window.location.origin + "/#/authredirect"
    );
    if ((env as any) == "development") {
      // 本地开发环测试用
      redirectUri = encodeURIComponent(adminUrl + "/#/authredirect");
    }
    // 登录请求
    if (url.indexOf("LOGIN") > 0) {
      if (url.indexOf("WX") > 0 || url.indexOf("QQ") > 0) {
        // @ts-ignore
        const type = params.state.split("_")[0];
        const code = params.code;
        window.opener.location.href =
          `${window.location.origin}/#/login?type=${type}&code=${code}&redirectUri=${redirectUri}&time=` +
          new Date().getTime();
      }
      window.close();
    } else if (url.indexOf("BIND") > 0) {
      if (url.indexOf("WX") > 0 || url.indexOf("QQ") > 0) {
        // @ts-ignore
        const type = params.state.split("_")[0];
        const code = params.code;
        http
          .request("put", "/upms/user/thridparty/bind", {
            params: { type, code, redirectUri }
          })
          .then(() => {
            window.close();
          });
      }
    }
  },
  methods: {}
};
</script>
