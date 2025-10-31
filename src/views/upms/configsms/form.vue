<!--
  - Copyright (C) 2024
  - All rights reserved, Designed By GcbdNovaX
  - 注意：
  - 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
  - 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
  - 一经发现盗用、分享等行为，将追究法律责任，后果自负
-->
<template>
  <div>
    <!-- 系统管理 - 短信配置 -->
    <basic-container>
      <el-card class="box-card">
        <template v-slot:header>
          <div class="clearfix">
            <span>{{ $t("upms.configsms.config") }}</span>
            <el-link
              type="primary"
              class="ml-2"
              target="_blank"
              href="https://www.aliyun.com/product/sms?spm=a2c4g.11186623.0.0.14314994jptE8D"
              >{{ $t("upms.configsms.openAliyunSMS")
              }}<el-icon><TopRight /></el-icon
            ></el-link>
          </div>
        </template>
        <el-form label-position="left" class="pl-[30px]">
          <el-form-item
            :label="$t('upms.configsms.isSelf')"
            label-width="150"
            class="mt-2"
          >
            <div>
              <el-radio-group v-model="form.isSelf">
                <el-radio value="1">{{ $t("commons.yes") }}</el-radio>
                <el-radio value="0">{{ $t("commons.no") }}</el-radio>
              </el-radio-group>
              <br />
              <div class="jl-text-tips">
                {{ $t("upms.configsms.isSelfTip") }}
              </div>
            </div>
          </el-form-item>
        </el-form>
        <avue-form
          v-if="form.isSelf == '1'"
          style="padding-left: 20px; margin-top: -20px"
          v-model="form"
          :option="tableOption"
          @submit="handleUpdate"
        >
          <template v-slot:templates>
            <avue-form ref="form2" v-model="templates" :option="tableOption2"
              ><template #templateNote>
                <div>
                  <el-popover placement="top" width="625" trigger="hover">
                    <img width="600" src="/img/tip/configsms-tip3.jpg" />
                    <template v-slot:reference>
                      <div>
                        <div
                          class="flex place-items-center text-gray-500 mt-[20px]"
                        >
                          <el-icon size="13"><el-icon-warning /></el-icon>
                          <div class="text-red-500 mx-[5px]">
                            {{ $t("upms.configsms.noteOnTemplate") }}
                            ${code} =
                            {{ $t("upms.configsms.verificationCode") }} ,
                            ${shopName} = {{ $t("upms.configsms.shopName") }} ,
                            ${mallName} =
                            {{ $t("upms.configsms.currentMallName") }},
                            ${userName} = {{ $t("upms.configsms.userAccount") }}
                          </div>
                          <el-link
                            type="primary"
                            class="ml-2"
                            target="_blank"
                            href="https://help.aliyun.com/zh/sms/user-guide/verification-code-template-specifications?spm=a2c4g.11186623.0.0.745a339fCeJBP6#section-9tx-f7q-end"
                            >{{ $t("upms.configsms.aliyunSMSTemplateDesc")
                            }}<el-icon><TopRight /></el-icon
                          ></el-link>
                          <el-link
                            type="primary"
                            class="ml-2"
                            target="_blank"
                            href="https://help.aliyun.com/zh/sms/product-overview/billing-of-messages-sent-to-chinese-mainland?spm=a2c4g.11186623.0.0.624536287TJ5sN"
                            >{{ $t("upms.configsms.pricingStandard")
                            }}<el-icon><TopRight /></el-icon
                          ></el-link>
                        </div>
                      </div>
                    </template>
                  </el-popover>

                  <el-popover placement="top" width="625" trigger="hover">
                    <img width="600" src="/img/tip/configsms-tip1.jpg" />
                    <template v-slot:reference>
                      <div class="w-[150px]">
                        <div class="flex place-items-center text-gray-500">
                          <el-icon size="13"><el-icon-warning /></el-icon>
                          <span class="mx-[5px]">{{
                            $t("upms.configsms.howToGetTemplateSignature")
                          }}</span>
                        </div>
                      </div>
                    </template>
                  </el-popover>
                  <el-popover placement="top" width="825" trigger="hover">
                    <img width="800" src="/img/tip/configsms-tip2.jpg" />
                    <template v-slot:reference>
                      <div class="w-[150px]">
                        <div class="flex place-items-center text-gray-500">
                          <el-icon size="13"><el-icon-warning /></el-icon>
                          <span class="mx-[5px]">{{
                            $t("upms.configsms.howToGetTemplateCode")
                          }}</span>
                        </div>
                      </div>
                    </template>
                  </el-popover>
                </div>
              </template>
            </avue-form>
          </template>
        </avue-form>

        <div v-else>
          <el-row justify="center" style="width: 100%">
            <el-button
              type="primary"
              @click="handleUpdate(form)"
              icon="Check"
              >{{ $t("commons.submit") }}</el-button
            >
          </el-row>
        </div>
        <br />
      </el-card>
    </basic-container>
  </div>
</template>
<script lang="ts">
import { getCurrentInstance, onMounted, reactive, toRefs } from "vue";
import { putObj, getObj2 } from "@/api/upms/configsms";
import { tableOption } from "@/const/crud/upms/configsms";

export default {
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      form: {} as any,
      tableOption: tableOption,
      templates: {},
      tableOption2: {
        menuBtn: false,
        labelWidth: 240,
        gutter: 50,
        span: 12,
        column: [
          {
            label: proxy.$t("upms.configsms.adminLoginSignature"),
            labelWidth: 400,
            prop: "signName1"
          },
          {
            label: proxy.$t("upms.configsms.templateCode"),
            labelWidth: 150,
            prop: "templateCode1",
            labelTip: '<img  width="600" src="/img/tip/configsms-tip5.png"/>'
          },
          {
            label: proxy.$t("upms.configsms.adminBindSignature"),
            labelWidth: 400,
            prop: "signName2"
          },
          {
            label: proxy.$t("upms.configsms.templateCode"),
            labelWidth: 150,
            prop: "templateCode2",
            labelTip: '<img  width="600" src="/img/tip/configsms-tip5.png"/>'
          },
          {
            label: proxy.$t("upms.configsms.adminUnbindSignature"),
            labelWidth: 400,
            prop: "signName3"
          },
          {
            label: proxy.$t("upms.configsms.templateCode"),
            labelWidth: 150,
            prop: "templateCode3",
            labelTip: '<img  width="600" src="/img/tip/configsms-tip5.png"/>'
          },
          {
            label: proxy.$t("upms.configsms.shopEntryCodeSignature"),
            labelWidth: 400,
            prop: "signName6"
          },
          {
            label: proxy.$t("upms.configsms.templateCode"),
            labelWidth: 150,
            prop: "templateCode6",
            labelTip: '<img  width="600" src="/img/tip/configsms-tip5.png"/>'
          },
          {
            label: proxy.$t("upms.configsms.shopEntrySuccessSignature"),
            labelWidth: 400,
            prop: "signName4"
          },
          {
            label: proxy.$t("upms.configsms.templateCode"),
            labelWidth: 150,
            prop: "templateCode4",
            labelTip: '<img  width="600" src="/img/tip/configsms-tip4.png"/>'
          },
          {
            label: proxy.$t("upms.configsms.newOrderNotificationSignature"),
            labelWidth: 400,
            prop: "signName5"
          },
          {
            label: proxy.$t("upms.configsms.templateCode"),
            labelWidth: 150,
            prop: "templateCode5",
            labelTip: '<img  width="600" src="/img/tip/configsms-tip7.jpg"/>'
          },
          {
            label: proxy.$t("upms.configsms.userLoginSignature"),
            labelWidth: 400,
            prop: "signName7"
          },
          {
            label: proxy.$t("upms.configsms.templateCode"),
            labelWidth: 150,
            prop: "templateCode7",
            labelTip: '<img  width="600" src="/img/tip/configsms-tip5.png"/>'
          },
          {
            label: proxy.$t("upms.configsms.userRegChangePhoneSignature"),
            labelWidth: 400,
            prop: "signName8"
          },
          {
            label: proxy.$t("upms.configsms.templateCode"),
            labelWidth: 150,
            prop: "templateCode8",
            labelTip: '<img  width="600" src="/img/tip/configsms-tip5.png"/>'
          },
          {
            label: "",
            labelWidth: 0,
            span: 24,
            prop: "templateNote"
          }
        ]
      }
    });
    onMounted(() => {
      handleGet();
    });
    function handleGet() {
      getObj2().then(response => {
        data.form = response.data ? response.data : {};
        data.templates = response.data ? response.data.templates : {};
      });
    }

    function handleUpdate(form?, done?) {
      if (!form) {
        form = data.form;
      }
      form.templates = data.templates;
      putObj(form)
        .then(response => {
          done && done();
          data.form = response.data;
          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.updateSuccess"),
            type: "success"
          });
        })
        .catch(() => {
          done && done();
        });
    }

    return { ...toRefs(data), handleGet, handleUpdate };
  }
};
</script>
<style>
.el-card.is-always-shadow {
  box-shadow: none;
}
</style>
