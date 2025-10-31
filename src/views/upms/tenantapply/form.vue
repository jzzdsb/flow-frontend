<!--
  - Copyright (C) 2024
  - All rights reserved, Designed By GcbdNovaX
  - 注意：
  - 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
  - 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
  - 一经发现盗用、分享等行为，将追究法律责任，后果自负
-->
<template>
  <div
    :class="{
      'mobile-apply': device == 'mobile',
      'pc-apply': device != 'mobile'
    }"
  >
    <div>
      <div class="tenantapplybg" />
      <div>
        <el-steps
          :active="active"
          :finish-status="form.status == '2' ? 'error' : 'success'"
          class="steps-layout"
          align-center
        >
          <el-step
            :title="$t('upms.tenantapply.fillInInformation')"
            :description="$t('upms.tenantapply.fillInMallInformation')"
          />
          <el-step
            :title="$t('upms.tenantapply.informationUnderReview')"
            :description="$t('upms.tenantapply.platformAdminReview')"
          />
          <el-step
            v-if="form.status != '1' && form.status != '2'"
            :title="$t('upms.tenantapply.settlementResult')"
            :description="$t('upms.tenantapply.settlementResult')"
          />
          <el-step
            v-if="form.status == '1'"
            :title="$t('upms.tenantapply.successfulSettlement')"
          />
          <el-step
            v-if="form.status == '2'"
            :title="$t('upms.tenantapply.failedSettlement')"
          />
        </el-steps>
      </div>
      <div class="box-card-apply-form">
        <div class="align-center">
          <div>
            <el-alert
              style="background-color: unset"
              :title="$t('upms.tenantapply.applyForSettlement')"
              type="warning"
              :closable="false"
              center
            />
            <div>
              <div class="flex-c">
                <el-link type="primary" href="/" :underline="false">{{
                  $t("upms.tenantapply.immediateLogin")
                }}</el-link>
              </div>
            </div>
          </div>
        </div>
        <div style="overflow: auto" class="mt-2">
          <avue-form
            ref="ruleFormRef"
            v-model="form"
            :option="type == 'view' ? formOption2 : formOption"
            @submit="handleUpdate"
          >
            <template #baseInfo2-header>
              <div>
                <el-text tag="b" size="large">{{
                  $t("upms.tenantapply.companyInfo")
                }}</el-text>
                <span class="ml-[20px]" style="color: #888">{{
                  $t("commons.applyTip")
                }}</span>
              </div>
            </template>
            <template #companyLicense>
              <div v-if="type == 'view'">
                <el-image
                  :src="form.companyLicense"
                  :preview-src-list="[form.companyLicense]"
                  :preview-teleported="true"
                />
              </div>
              <div v-else>
                <SingleImgUpload
                  v-model:value="form.companyLicense"
                  :needToken="false"
                  actionUrl="/upms/file/upload/out?fileType=image&dir=tenantapply/"
                />
              </div>
            </template>
            <template #smsCode>
              <div>
                <el-input
                  v-model="form.smsCode"
                  size="default"
                  :disabled="type == 'view'"
                  :placeholder="$t('upms.tenantapply.enterVerificationCode')"
                >
                  <template #suffix>
                    <el-button
                      link
                      :disabled="isDisabled"
                      style="height: 32px !important"
                      @click="useVerifyCodeF"
                    >
                      {{
                        text.length > 0
                          ? text + $t("login.info")
                          : $t("login.getVerifyCode")
                      }}
                    </el-button>
                  </template>
                </el-input>
              </div>
            </template>
          </avue-form>
        </div>
      </div>
      <div class="mt-[20px] text-center">
        <div v-if="applyLogId" class="flex-c">
          <el-text>{{ $t("upms.tenantapply.applicationRecord") }}</el-text>
          <a
            class="cursor-pointer text-blue-600"
            @click="queryView(applyLogId)"
          >
            {{ applyLogId }}
          </a>
        </div>
        <a class="cursor-pointer ml-[10px] text-blue-600" @click="toView">{{
          $t("upms.tenantapply.applicationInquiry")
        }}</a>
        <a
          v-if="form.id || applyLogId"
          class="cursor-pointer text-blue-600 ml-[10px]"
          @click="reApply"
          >{{ $t("upms.tenantapply.reapply") }}</a
        >
      </div>
      <br />
      <Footer />
      <br />
    </div>
  </div>
</template>
<script lang="ts">
import { useRoute } from "vue-router";
import { useNav } from "@/layout/hooks/useNav";
import { useRenderIcon } from "@/components/re-icon/src/hooks";
import { useVerifyCode } from "@/layout/login/utils/verifyCode";
import { storageLocal } from "@pureadmin/utils";
import { getCurrentInstance, onMounted, reactive, ref, toRefs } from "vue";
import { putObj, getOne } from "@/api/upms/tenantapply";
import { formOption, formOption2 } from "@/const/crud/upms/tenantapply";
import Footer from "@/layout/components/footer/index.vue";
export default {
  components: {
    Footer
  },
  setup() {
    const { proxy } = getCurrentInstance();
    const { isDisabled, text } = useVerifyCode();
    const ruleFormRef = ref();

    const data = reactive({
      form: {
        id: "",
        status: "",
        companyLicense: "",
        userPhone: "",
        smsCode: ""
      },
      formOption,
      formOption2,
      fileList: [],
      addressInfo: [],
      type: undefined,
      id: undefined,
      active: 0,
      tenantInfo: null,
      applyLogId: undefined,
      useRenderIcon,
      headers: {}
    });

    const { device } = useNav();
    const route = useRoute();
    onMounted(() => {
      data.id = route.query.id;
      try {
        const applyLogId = storageLocal().getItem("applyTenantId");
        if (applyLogId) {
          data.type = route.query.type;
          data.applyLogId = applyLogId;
        }
        getOneF();
      } catch (e) {}
      if (data.type == "edit" || data.type == "view") {
        data.active = 1;
        getOneF();
      }
    });

    function toView() {
      proxy
        .$prompt(
          proxy.$t("upms.tenantapply.enterApplicationNumber"),
          proxy.$t("commons.tip"),
          {
            confirmButtonText: proxy.$t("commons.confirm"),
            cancelButtonText: proxy.$t("commons.cancel"),
            inputPattern: /\S/,
            inputErrorMessage: proxy.$t(
              "upms.tenantapply.incorrectApplicationNumberFormat"
            )
          }
        )
        .then(({ value }) => {
          window.location.href =
            "#/upms/tenantapply/form?type=view&id=" + value;
          location.reload();
        });
    }

    function queryView(value) {
      window.location.href = "#/upms/tenantapply/form?type=view&id=" + value;
      location.reload();
    }

    function reApply() {
      window.location.href = "#/upms/tenantapply/form";
      location.reload();
    }

    function getOneF() {
      if (data.id && data.id != "undefined")
        getOne({
          id: data.id
        }).then(response => {
          if (response.data) {
            data.form = response.data;
            if (data.form.status == "1") {
              data.type = "view";
            } else {
              data.type = "edit";
            }
            if (data.form.status != "0") {
              data.active = 3;
            }
          } else {
            proxy.$message({
              showClose: true,
              message: proxy.$t("upms.tenantapply.noSuchApplication"),
              type: "error"
            });
          }
        });
    }
    function handleUpdate(form, done) {
      putObj(form)
        .then(response => {
          if (response.data.id) {
            storageLocal().setItem("applyTenantId", response.data.id);
          }
          window.location.href =
            "#/upms/tenantapply/form?type=view&id=" + response.data.id;
          location.reload();
        })
        .catch(() => {
          done();
        });
    }

    async function useVerifyCodeF() {
      const valid = await ruleFormRef.value.validateField(["userPhone"]);
      if (valid) {
        useVerifyCode().start(
          ruleFormRef.value,
          "userPhone",
          data.form.userPhone,
          60,
          6,
          false
        );
      }
    }

    return {
      ...toRefs(data),
      ruleFormRef,
      device,
      toView,
      reApply,
      getOneF,
      handleUpdate,
      queryView,
      useVerifyCodeF,
      text,
      isDisabled
    };
  }
};
</script>
<style lang="scss" scoped>
:deep(.el-input__suffix) {
  height: 32px;

  .el-input__suffix-inner > :first-child {
    margin-right: 0;
    margin-bottom: 0;
    margin-left: 0;
  }
}

.pc-apply {
  background-color: #fff;
  .tenantapplybg {
    height: 336px;
    background-color: #fff;
    background-image: url("https://joolun-plus-1313274050.cos.ap-nanjing.myqcloud.com/joolun-plus-uniapp-pc/Joolun-Plus-tenantapplybg.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
  }

  .steps-layout {
    margin-top: -160px;
    display: flex;
    justify-items: center;
    margin-bottom: 10px;
    width: 100%;
  }

  .box-card-apply-form {
    box-shadow: none;
    background: #fff;
    margin-right: 300px;
    margin-left: 300px;
  }
  .login-div {
    justify-content: center;
    display: flex;
  }
}

// 移动端适配
.mobile-apply {
  background-color: #fff;
  .tenantapplybg {
    height: 366px;
    width: 100%;
    background-color: #fff;
    background-image: url("https://joolun-plus-1313274050.cos.ap-nanjing.myqcloud.com/joolun-plus-uniapp-pc/Joolun-Plus-tenantapplybg.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
    display: flex;
    position: absolute;
  }
  .steps-layout {
    padding: 120px 0 0 0;
    display: flex;
    justify-items: center;
    margin-bottom: 10px;
    width: 100%;
  }

  .box-card-apply-form {
    box-shadow: none;
    padding-left: 5px;
    padding-right: 5px;
  }
  .login-div {
    display: flex;
    justify-content: center;
  }
}
</style>
<style scoped>
.image-uploader .image {
  display: block;
  width: 128px;
  height: 128px;
}
</style>

<style>
.image-uploader .el-upload {
  position: relative;
  overflow: hidden;
  cursor: pointer;
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  transition: var(--el-transition-duration-fast);
}

.image-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.image-uploader-icon {
  width: 128px;
  height: 128px;
  font-size: 28px;
  color: #8c939d;
  text-align: center;
}

.el-alert__title {
  font-size: 20px;
  font-weight: 900;
}

.el-card__header {
  border-bottom: none;
}

.el-card__body {
  padding: 0 0 100px;
}

.avue-group .el-collapse-item__header {
  border-bottom: none;
}

.el-card.is-always-shadow {
  box-shadow: none;
}

.el-form-item__label {
  justify-content: flex-start;
}
</style>
