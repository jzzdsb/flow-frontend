<!--
  - Copyright (C) 2024
  - All rights reserved, Designed By GcbdNovaX
  - 注意：
  - 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
  - 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
  - 一经发现盗用、分享等行为，将追究法律责任，后果自负
-->
<script setup lang="ts">
import Cookies from "js-cookie";
import { encrypt, decrypt } from "./utils/pwdEncrypt";

import { useI18n } from "@/locales/setupI18n";
const { $t } = useI18n();
import Motion from "./utils/motion";
import { useRoute, useRouter } from "vue-router";
import { message } from "@/utils/message";
import { loginRules } from "./utils/rule";
import phone from "./components/phone.vue";
import thirdPart from "./components/thirdPart.vue";
import update from "./components/update.vue";
import Lang from "@/layout/components/lang/index.vue";
import Footer from "@/layout/components/footer/index.vue";
import { useNav } from "@/layout/hooks/useNav";
import type { FormInstance } from "element-plus";
import { operates } from "./utils/enums";
import { useLayout } from "@/layout/hooks/useLayout";
import { useUserStoreHook } from "@/store/modules/user";
import { bg, logo, background } from "./utils/static";
import { useRenderIcon } from "@/components/re-icon/src/hooks";
import { ElNotification } from "element-plus";
import {
  ref,
  reactive,
  onMounted,
  onBeforeUnmount,
  computed,
  getCurrentInstance
} from "vue";
import { useTranslationLang } from "@/layout/hooks/useTranslationLang";
import { useDataThemeChange } from "@/layout/hooks/useDataThemeChange";
import { getTopMenu, initRouter } from "@/router/utils";
import { authorize } from "@/api/upms/client";

import dayIcon from "@/assets/svg/day.svg";
import darkIcon from "@/assets/svg/dark.svg";
import globalization from "@/assets/svg/globalization.svg";
import Lock from "@iconify-icons/ri/lock-fill";
import Check from "@iconify-icons/ep/check";
import User from "@iconify-icons/ri/user-3-fill";
import ThirdPart from "@/layout/login/components/thirdPart.vue";
import Search from "@/layout/components/search/index.vue";
import { root, warpperEnv } from "@build/utils";
import { loadEnv } from "vite";
//@ts-ignore
defineOptions({
  name: "Login"
});
const route = useRoute();
const router = useRouter();
const loading = ref(false);
const checked = ref(false);
const ruleFormRef = ref<FormInstance>();

const ssoLogin = route.query.sso_login || "0";

const currentPage = computed(() => {
  return useUserStoreHook().currentPage;
});
const { initStorage } = useLayout();
initStorage();

const { dataTheme, dataThemeChange } = useDataThemeChange();
dataThemeChange();
const { title, getDropdownItemStyle, getDropdownItemClass } = useNav();
const { locale, translationCh, translationEn } = useTranslationLang();

const verifyCodeConfig = reactive({
  src: `${import.meta.env.VITE_PUBLIC_API_PATH}/code`.replace(/\/+/g, "/"), //"/code",
  value: "",
  len: 5,
  type: "image"
});
const ruleForm = reactive({
  username: "",
  password: "",
  code: "",
  randomStr: ""
});

const onLogin = async (formEl: FormInstance | undefined) => {
  loading.value = true;
  if (!formEl) return;
  if (ssoLogin == "1") {
    // sso登录
    await formEl.validate((valid, fields) => {
      if (valid) {
        useUserStoreHook()
          .loginByUsername({ ...ruleForm, ...route.query })
          .then(res => {
            rememberPwd();
            // 跳转应用
            const client_id = route.query.client_id;
            const redirect_uri = route.query.redirect_uri;
            const response_type = route.query.response_type;
            const scope = route.query.scope;

            authorize({
              response_type: response_type,
              client_id: client_id,
              redirect_uri: redirect_uri,
              scope: scope
            }).then(res => {
              if (res?.data?.redirectUrl) {
                window.open(res.data.redirectUrl, "_blank");
                message("授权成功", { type: "success" });
              } else {
                message($t("授权失败"), { type: "error" });
              }
            });
          })
          .catch(() => {
            loading.value = false;
            refreshCode();
          });
      } else {
        loading.value = false;
        return fields;
      }
    });
  } else {
    // 普通登录
    await formEl.validate((valid, fields) => {
      if (valid) {
        useUserStoreHook()
          .loginByUsername(ruleForm)
          .then(res => {
            if (res) {
              rememberPwd();
              // 初始化路由
              initRouter()
                .then(() => {
                  router.push(getTopMenu(true).path);
                  message($t("login.loginSuccess"), { type: "success" });
                  loading.value = false;
                })
                .catch(() => {
                  loading.value = false;
                  refreshCode();
                });
            } else {
              loading.value = false;
            }
          })
          .catch(() => {
            loading.value = false;
            refreshCode();
          });
      } else {
        loading.value = false;
        return fields;
      }
    });
  }
};
// 获取账号密码
const getCookie = () => {
  const username = Cookies.get("username");
  const password = Cookies.get("password");
  const rememberChecked = Cookies.get("rememberChecked");
  if (username) {
    ruleForm.username = username;
  }
  if (password) {
    ruleForm.password = decrypt(password) as string;
  }
  if (rememberChecked) {
    checked.value = true;
  }
};
// 记住密码 30天
const rememberPwd = () => {
  if (checked.value) {
    Cookies.set("username", ruleForm.username, { expires: 30 });
    Cookies.set("password", encrypt(ruleForm.password) as string, {
      expires: 30
    });
    Cookies.set("rememberChecked", String(checked.value), {
      expires: 30
    });
  } else {
    Cookies.remove("username");
    Cookies.remove("password");
    Cookies.remove("rememberChecked");
  }
};

/**
 * 生成随机len位数字
 */
function randomLenNum(len: number, date?: boolean) {
  let random = "";
  random = Math.ceil(Math.random() * 100000000000000)
    .toString()
    .substr(0, len || 4);
  if (date) random = random + Date.now();
  return random;
}

function refreshCode() {
  ruleForm.code = "";
  ruleForm.randomStr = randomLenNum(verifyCodeConfig.len, true);
  verifyCodeConfig.type === "text"
    ? (verifyCodeConfig.value = randomLenNum(verifyCodeConfig.len))
    : (verifyCodeConfig.src = `${import.meta.env.VITE_PUBLIC_API_PATH}/code?randomStr=${ruleForm.randomStr}`);
}
/** 使用公共函数，避免`removeEventListener`失效 */
function onkeypress({ code }: KeyboardEvent) {
  if (code === "Enter") {
    onLogin(ruleFormRef.value);
  }
}

function clickOperate(item: any, index: number) {
  if (index == 1) {
    useUserStoreHook().SET_CURRENTPAGE(0);
    // 店铺入驻
    window.open("#/upms/tenant/index-outside", "_blank");
  }
  if (index == 2) {
    useUserStoreHook().SET_CURRENTPAGE(0);
    // 商城入驻
    window.open("#/upms/tenantapply/form", "_blank");
  } else {
    // 手机登陆
    useUserStoreHook().SET_CURRENTPAGE(index + 1);
  }
}
onMounted(() => {
  window.document.addEventListener("keypress", onkeypress);
  getCookie();
  refreshCode();
});

onBeforeUnmount(() => {
  window.document.removeEventListener("keypress", onkeypress);
});
useBrowser();
// 提示使用主流浏览器打开系统
function useBrowser() {
  const browser = navigator.userAgent.toLowerCase();
  let isIE =
    browser.indexOf("msie") > -1 ||
    browser.indexOf("trident") > -1 ||
    browser.indexOf("edge") > -1;
  if (isIE) {
    setTimeout(() => {
      ElNotification({
        title: "浏览器兼容提示",
        dangerouslyUseHTMLString: true,
        message:
          "请使用Google、Safari、360极速等主流浏览器并升级到最新版本进行操作，否则页面可能出现未知错误！<a href='https://pc.qq.com/detail/18/detail_21258.html' target='_blank' style='color: #2233ff'>立即下载</a>",
        duration: 0,
        type: "warning"
      });
    }, 500);
  }
}
</script>

<template>
  <div class="select-none">
    <!-- <div class="wave">
      <el-image :src="bg" fit="cover" />
    </div> -->
    <div v-if="false" class="flex-c absolute right-5 top-3 z-20">
      <!-- 主题切换  -->
      <el-switch
        v-model="dataTheme"
        inline-prompt
        :active-icon="dayIcon"
        :inactive-icon="darkIcon"
        @change="dataThemeChange"
      />
      <!-- 国际化 -->
      <Lang />
    </div>
    <div class="login-container">
      <div class="login-left">
        <div class="login-left-img">
          <el-image :src="bg" fit="fill" class="h-full w-full" />
        </div>
        <div class="absolute w-[100px] h-[100px] hidden md:block">
          <el-image :src="logo" fit="fill" />
        </div>
        <div class="logo-title relative" style="margin-top: 120px">
          贵州大数据集团数字化管控平台
          <div class="absolute top-0">
            <el-image :src="background" fit="fill" />
          </div>
        </div>
        <h4 class="login-desc">
          <!-- {{ $t("layout.fullShopSystemDescription") }} -->
        </h4>
        <el-card v-if="false" class="mt-5 login-account">
          <el-alert title="演示账号" type="error" :closable="false">
            <div>
              <div>
                为便于理解故划分了以下演示账号，实际账号权限可根据自己实际情况自由分配
              </div>
              <div>
                <el-text tag="b">
                  如需购买或了解更多请前往<el-link
                    href="http://www.gzdata.com.cn"
                    type="success"
                    target="_blank"
                    >官网</el-link
                  >联系客服,其他联系方法都是骗子(如发短信、未经过沟通主动加微信等)
                </el-text>
              </div>
            </div>
          </el-alert>
          <el-row class="mt-2" :gutter="10">
            <el-col :span="12">
              <el-alert title="系统管理员" type="success" :closable="false">
                <div
                  style="position: relative; z-index: 9999; user-select: text"
                >
                  <div>账号： system</div>
                  <div>密码： www.gzdata.com.cn</div>
                  <div class="jl-text-tips mt-2">
                    系统最高权限，可通过切换租户来管理指定租户（商城）的数据
                  </div>
                </div>
              </el-alert>
            </el-col>
            <el-col :span="12">
              <el-alert title="商城管理员" type="success" :closable="false">
                <div
                  style="position: relative; z-index: 9999; user-select: text"
                >
                  <div>账号： mall</div>
                  <div>密码： www.gzdata.com.cn</div>
                  <div class="jl-text-tips mt-2">
                    管理租户【GcbdNovaX旗舰版演示商城】的商城数据
                  </div>
                </div>
              </el-alert>
            </el-col>
          </el-row>
          <el-row class="mt-2" :gutter="10" />
        </el-card>
      </div>
      <div class="login-box">
        <div class="login-form">
          <img src="@/assets/appcenter/top_header_title_log.gif" />
          <Motion>
            <h2 v-if="ssoLogin == '1'" class="outline-none">授权登录</h2>
            <h2 v-else class="outline-none">{{ $t("login.login") }}</h2>
          </Motion>

          <el-form
            v-if="currentPage == 0 || currentPage == 2 || currentPage == 3"
            ref="ruleFormRef"
            style="margin-top: 50px"
            :model="ruleForm"
            :rules="loginRules"
            size="large"
          >
            <Motion :delay="100">
              <el-form-item
                :rules="[
                  {
                    required: true,
                    message: $t('login.usernameReg'),
                    trigger: 'blur'
                  }
                ]"
                prop="username"
              >
                <el-input
                  v-model="ruleForm.username"
                  clearable
                  :placeholder="$t('login.username')"
                  :prefix-icon="useRenderIcon(User)"
                />
              </el-form-item>
            </Motion>

            <Motion :delay="150">
              <el-form-item prop="password">
                <el-input
                  v-model="ruleForm.password"
                  clearable
                  show-password
                  :placeholder="$t('login.password')"
                  :prefix-icon="useRenderIcon(Lock)"
                />
              </el-form-item>
            </Motion>
            <Motion :delay="200">
              <el-form-item prop="code">
                <el-input
                  v-model="ruleForm.code"
                  clearable
                  :placeholder="$t('login.verifyCode')"
                  :prefix-icon="useRenderIcon('ri:shield-keyhole-line')"
                >
                  <template v-slot:append>
                    <div class="login-code">
                      <span
                        v-if="verifyCodeConfig.type == 'text'"
                        class="login-code-img"
                        @click="refreshCode"
                        >{{ verifyCodeConfig.value }}</span
                      >
                      <img
                        v-else
                        :src="verifyCodeConfig.src"
                        class="login-code-img"
                        @click="refreshCode"
                      />
                    </div>
                  </template>
                </el-input>
              </el-form-item>
            </Motion>
            <Motion :delay="250">
              <el-form-item>
                <div class="w-full h-[20px] flex justify-between items-center">
                  <el-checkbox v-model="checked">
                    {{ $t("login.remember") }}
                  </el-checkbox>
                </div>
                <el-button
                  style="
                    min-height: 50px;
                    font-size: 16px;
                    border: none;
                    border-radius: 50px;
                  "
                  class="w-full mt-8"
                  size="default"
                  type="primary"
                  :loading="loading"
                  @click="onLogin(ruleFormRef)"
                >
                  {{ $t("login.login") }}
                </el-button>
              </el-form-item>
            </Motion>
            <Motion v-if="ssoLogin != '1'" :delay="300">
              <el-form-item>
                <div class="w-full h-[20px] flex justify-between items-center">
                  <!-- <el-button
                    v-for="(item, index) in operates"
                    :key="index"
                    style="height: 40px; border-radius: 50px"
                    class="w-full mt-4"
                    size="default"
                    @click="clickOperate(item, index)"
                  >
                    {{item.title}}
                    {{ $t(item.title) }}
                  </el-button> -->
                </div>
              </el-form-item>
            </Motion>
          </el-form>
          <!-- <Motion v-if="currentPage === 0" :delay="350">
            <third-part />
          </Motion> -->
          <!-- 手机号登录 -->
          <!-- <phone v-if="currentPage === 1" /> -->
          <!-- 忘记密码 -->
          <update v-if="currentPage === 4" />
          <Footer />
          <br />
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@import url("../../style/login.css");
</style>

<style lang="scss" scoped>
:deep(.el-input-group__append, .el-input-group__prepend) {
  padding: 0;
}
.translation {
  :deep(.el-dropdown-menu__item) {
    padding: 5px 40px;
  }

  .check-zh {
    position: absolute;
    left: 20px;
  }

  .check-en {
    position: absolute;
    left: 20px;
  }
}
</style>
