<script setup lang="ts">
import { useI18n } from "@/locales/setupI18n";
const { $t } = useI18n();
import { ref, reactive } from "vue";
import Motion from "../utils/motion";
import { message } from "@/utils/message";
import { phoneRules } from "../utils/rule";
import type { FormInstance } from "element-plus";
import { useVerifyCode } from "../utils/verifyCode";
import { useUserStoreHook } from "@/store/modules/user";
import { useRenderIcon } from "@/components/re-icon/src/hooks";
import Iphone from "@iconify-icons/ep/iphone";
import { goFirstPage, initRouter } from "@/router/utils";

const loading = ref(false);
const ruleForm = reactive({
  phone: "",
  verifyCode: ""
});
const ruleFormRef = ref<FormInstance>();
const { isDisabled, text } = useVerifyCode();

const onLogin = async (formEl: FormInstance | undefined) => {
  loading.value = true;
  if (!formEl) return;
  await formEl.validate((valid, fields) => {
    if (valid) {
      // 手机验证码登陆
      useUserStoreHook()
        .loginByPhone({
          phone: ruleForm.phone,
          code: ruleForm.verifyCode
        })
        .then(res => {
          if (res) {
            // 初始化路由
            initRouter().then(() => {
              goFirstPage(true);
              message($t("layout.loginSuccess"), { type: "success" });
              setTimeout(() => {
                loading.value = false;
                useUserStoreHook().SET_CURRENTPAGE(0);
              }, 3000);
            });
          }
        })
        .catch(() => {
          // message(err, { type: "error" });
          loading.value = false;
        });
    } else {
      loading.value = false;
      return fields;
    }
  });
};

function onBack() {
  useVerifyCode().end();
  useUserStoreHook().SET_CURRENTPAGE(0);
}
function sendSmsVerifyCode() {
  useVerifyCode().start(ruleFormRef.value, "phone", ruleForm.phone);
}
</script>

<template>
  <el-form ref="ruleFormRef" :model="ruleForm" :rules="phoneRules" size="large">
    <Motion>
      <el-form-item prop="phone">
        <el-input
          clearable
          v-model="ruleForm.phone"
          :placeholder="$t('login.phone')"
          :prefix-icon="useRenderIcon(Iphone)"
        />
      </el-form-item>
    </Motion>

    <Motion :delay="100">
      <el-form-item prop="verifyCode">
        <div class="w-full flex justify-between">
          <el-input
            clearable
            v-model="ruleForm.verifyCode"
            :placeholder="$t('login.smsVerifyCode')"
            :prefix-icon="useRenderIcon('ri:shield-keyhole-line')"
          />
          <el-button
            :disabled="isDisabled"
            class="ml-2 button-code"
            @click="sendSmsVerifyCode()"
          >
            {{
              text.length > 0
                ? text + $t("login.info")
                : $t("login.getVerifyCode")
            }}
          </el-button>
        </div>
      </el-form-item>
    </Motion>

    <Motion :delay="150">
      <el-form-item>
        <el-button
          class="w-full"
          style="
            min-height: 50px;
            font-size: 16px;
            background-color: #000;
            border: none;
            border-radius: 50px;
          "
          size="default"
          type="primary"
          :loading="loading"
          @click="onLogin(ruleFormRef)"
        >
          {{ $t("login.login") }}
        </el-button>
      </el-form-item>
    </Motion>

    <Motion :delay="200">
      <el-form-item>
        <el-button
          class="w-full"
          style="min-height: 50px; font-size: 16px; border-radius: 50px"
          size="default"
          @click="onBack"
        >
          {{ $t("login.back") }}
        </el-button>
      </el-form-item>
    </Motion>
  </el-form>
</template>

<style lang="scss" scoped>
.button-code {
  height: 40px !important;
  margin-right: 0;
  margin-bottom: 0;
}
</style>
