<!--
  - Copyright (C) 2024
  - All rights reserved, Designed By GcbdNovaX
  - 注意：
  - 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
  - 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
  - 一经发现盗用、分享等行为，将追究法律责任，后果自负
-->
<template>
  <div class="app-container calendar-list-container">
    <basic-container>
      <avue-form
        style="padding-left: 30px; margin-top: 20px"
        :option="option"
        v-model="form"
        @submit="handleSubmit"
      />
    </basic-container>
  </div>
</template>
<script lang="ts">
import { getCurrentInstance, reactive, toRefs } from "vue";
import { sendSms } from "@/api/upms/sms";
export default {
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      form: {},
      option: {
        labelPosition: "left",
        column: [
          {
            label: proxy.$t("upms.sms.signatureName"),
            prop: "signName",
            type: "select",
            labelWidth: "140",
            row: "true",
            rules: [
              {
                required: true,
                message: proxy.$t("upms.sms.selectSignatureName"),
                trigger: "blur"
              }
            ],
            dicData: [
              {
                label: proxy.$t("upms.sms.mallName"),
                value: "JooLun商城"
              }
            ]
          },
          {
            label: proxy.$t("upms.sms.template"),
            labelWidth: "140",
            prop: "templateCode",
            type: "select",
            row: "true",
            rules: [
              {
                required: true,
                message: proxy.$t("upms.sms.selectTemplateID"),
                trigger: "blur"
              }
            ],
            dicData: [
              {
                label: proxy.$t("upms.sms.registrationVerificationCode"),
                value: "SMS_183247308"
              }
            ]
          },
          {
            label: proxy.$t("upms.sms.mobilePhoneNumber"),
            labelWidth: "140",
            prop: "phoneNumbers",
            row: "true",
            rules: [
              {
                required: true,
                message: proxy.$t("upms.sms.enterMobilePhoneNumber"),
                trigger: "blur"
              }
            ]
          },
          {
            label: proxy.$t("upms.sms.templateActualValue"),
            prop: "templateParam",
            type: "textarea",
            labelWidth: "180",
            labelTip: proxy.$t("upms.sms.actualValueJsonFormat"),
            value: '{"code":"66987"}'
          }
        ]
      }
    });

    function handleSubmit(row, done) {
      sendSms(row)
        .then(() => {
          proxy.$message({
            showClose: true,
            message: proxy.$t("upms.emailconfig.sendSuccess"),
            type: "success"
          });
          done();
        })
        .catch(() => {
          done();
        });
    }

    return { ...toRefs(data), handleSubmit };
  }
};
</script>
