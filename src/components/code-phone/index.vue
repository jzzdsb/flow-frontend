<!--
  - Copyright (C) 2024
  - All rights reserved, Designed By GcbdNovaX
  - 注意：
  - 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
  - 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
  - 一经发现盗用、分享等行为，将追究法律责任，后果自负
-->
<template>
  <div class="code-phone">
    <el-form
      :rules="formRules"
      ref="ruleFormRef"
      :model="formData"
      label-width="0"
    >
      <el-form-item prop="phone">
        <el-input
          class="input-phone"
          v-model="formData.phone"
          :disabled="type == '3'"
          :placeholder="$t('components.codephone.enterPhoneNumber')"
        >
          <template v-slot:prefix>
            <i class="login-icon">
              <img class="icon-login-icon" src="/img/login/login-phone.png" />
            </i>
          </template>
        </el-input>
      </el-form-item>
      <el-form-item prop="code">
        <div class="w-full flex justify-between items-center">
          <el-input
            v-model="formData.code"
            @keyup.enter="handleDone"
            :placeholder="$t('components.codephone.enterVerificationCode')"
          >
            <template v-slot:prefix>
              <i class="login-icon">
                <img class="icon-login-icon" src="/img/login/login-code.png" />
              </i>
            </template>
          </el-input>
          <el-button
            :disabled="isDisabled"
            class="ml-2"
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
      <el-form-item>
        <el-button type="primary" class="w-full" @click="handleDone()">{{
          type == "1" ? $t("components.codephone.login") : $t("commons.confirm")
        }}</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script lang="ts">
/**
 * 输入手机号并发送验证码
 */
import { getCurrentInstance, reactive, toRefs, ref } from "vue";
import { isPhone as validatePhone } from "@pureadmin/utils";
import { sendCode } from "@/api/upms/phone";
import { useVerifyCode } from "@/layout/login/utils/verifyCode";
export default {
  props: {
    type: {
      type: String
    },
    phone: {
      type: String
    }
  },

  setup(props, context) {
    const { isDisabled, text } = useVerifyCode();
    const { proxy } = getCurrentInstance();
    const data = reactive({
      formData: {
        phone: "",
        code: ""
      },
      formRules: {
        phone: [
          {
            required: true,
            trigger: "blur",
            validator: (rule, value, callback) => {
              if (validatePhone(value)[0]) {
                callback(new Error(validatePhone(validatePhone(value))[1]));
              } else {
                callback();
              }
            }
          }
        ],
        code: [
          {
            required: true,
            trigger: "blur",
            validator: (rule, value, callback) => {
              if (value?.length != 4) {
                callback(
                  new Error(proxy.$t("components.codephone.enter4DigitCode"))
                );
              } else {
                callback();
              }
            }
          }
        ]
      }
    });
    const ruleFormRef = ref();

    (() => {
      data.formData.phone = props.phone;
    })();

    async function handleDone() {
      ruleFormRef.value.validate(valid => {
        if (valid) {
          context.emit("handleDone", data.formData, props.type);
        }
      });
    }

    function sendSmsVerifyCode() {
      useVerifyCode().start(ruleFormRef.value, "phone", data.formData.phone);
    }
    return {
      ...toRefs(data),
      handleDone,
      ruleFormRef,
      sendSmsVerifyCode,
      isDisabled,
      text
    };
  }
};
</script>
<style lang="scss" scoped>
.code-phone {
  padding-right: 20px;
  padding-left: 20px;
}

.login-icon {
  display: flex;
  align-items: center;
  height: 35px;
}

.icon-login-icon {
  width: 24px;
  height: 24px;
}
</style>
