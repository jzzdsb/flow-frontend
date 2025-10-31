<!--
  - Copyright (C) 2024
  - All rights reserved, Designed By GcbdNovaX
  - 注意：
  - 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
  - 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
  - 一经发现盗用、分享等行为，将追究法律责任，后果自负
-->
<!-- 租户套餐升级购买等操作-->
<template>
  <div>
    <el-card>
      <el-row justify="center" style="padding: 40px 20px 10px">
        <!--        <div>套餐信息</div>-->
        <div>
          <div class="text-center">
            <span>{{ tenantInfoMy.name }}</span>
          </div>
          <div
            class="mt-[10px]"
            style="font-size: 28px; color: #111; text-align: center"
          >
            <span>{{
              tenantPackageMyName || $t("upms.tenant.noPackageAvailable")
            }}</span>
          </div>
          <el-row
            v-if="tenantInfoMy.packageId && tenantInfoMy.id"
            class="mt-[10px]"
            style="font-size: 14px; color: #f40"
            align="middle"
            justify="start"
          >
            <div>
              {{ $t("upms.tenant.expirationTime")
              }}{{ tenantInfoMy.expireTime }}
            </div>
            <div style="margin-left: 10px; font-size: 14px; color: #f40">
              <span v-if="expireTimeDayMy && expireTimeDayMy < 0"
                >{{ $t("upms.tenant.expired") }}{{ Math.abs(expireTimeDayMy)
                }}{{ $t("upms.tenant.days") }}</span
              >
              <span v-else-if="expireTimeDayMy == 0"
                >{{ $t("upms.tenant.remainingTime") }}{{ expireTimeDayMyHour }}
              </span>
              <span v-else>
                {{ expireTimeDayMy
                }}{{ $t("upms.tenant.daysUntilExpiration") }}</span
              >
            </div>
          </el-row>
        </div>
      </el-row>
      <div style="margin: 0 20px">
        <el-form
          ref="elFormRef"
          class="pt-[10px]"
          :rules="formRules"
          :model="form"
        >
          <el-tabs
            v-model="activeName"
            style="
              width: 260px;
              padding: 5px;
              margin: auto;
              border: solid 1px rgb(30 32 35 / 10%);
              border-radius: 10px;
            "
            class="flex justify-center"
            @tab-change="tabChange"
          >
            <el-tab-pane
              v-if="tenantInfoMy.packageId"
              :label="$t('upms.tenant.packageRenewal')"
              name="first"
            >
              <br />
            </el-tab-pane>
            <el-tab-pane
              v-if="tenantInfoMy.packageId"
              :label="$t('upms.tenant.packageUpgrade')"
              name="second"
            >
              <br />
            </el-tab-pane>
            <el-tab-pane
              v-if="tenantInfoMy.packageId"
              :label="$t('upms.tenant.packageRecords')"
              name="third"
            >
              <br />
            </el-tab-pane>
          </el-tabs>
          <div v-if="activeName == 'second'" class="mt-[20px]">
            <el-form-item prop="packageId">
              <el-row>
                <el-col :span="24"
                  ><el-radio-group
                    v-model="form.packageId"
                    @change="getTenantPackageCost"
                  >
                    <el-radio-button
                      v-for="(item, index) in tenantPackageData"
                      :key="index"
                      :value="item.id"
                    >
                      <span>{{ item.name }}</span>
                    </el-radio-button>
                  </el-radio-group>
                </el-col>
                <el-col :span="24">
                  <div class="mt-[10px]">
                    {{ $t("upms.tenant.packageDescription")
                    }}{{ tenantPackage.description }}
                  </div>
                </el-col>
              </el-row>
            </el-form-item>
            <div
              v-if="
                tenantInfoMy.packageId &&
                tenantInfoMy.packageId != form.packageId
              "
            >
              <el-alert
                :title="$t('upms.tenant.noteInconsistentPackage')"
                type="error"
                :closable="false"
              />
            </div>
          </div>
          <div v-if="activeName != 'third'" class="mt-[20px]">
            <el-form-item
              :label="$t('upms.tenant.packageType')"
              prop="packageCostId"
            >
              <el-row>
                <el-col :span="24"
                  ><el-radio-group
                    v-model="form.packageCostId"
                    fill="#ffffff"
                    text-color="#666666"
                    @change="changeTenantPackageCost"
                  >
                    <el-radio-button
                      v-for="(item, index) in tenantPackageCostData"
                      border
                      :key="index"
                      :value="item.id"
                      :class="
                        form.packageCostId == item.id ? 'radio-check-item' : ''
                      "
                    >
                      <!--                  选中icon-->
                      <el-button
                        v-if="form.packageCostId == item.id"
                        class="icon-check"
                        type="success"
                        icon="Check"
                        size="small"
                        circle
                      />

                      <div>
                        <el-image
                          :src="item.img"
                          fit="fill"
                          style="width: 100px; height: 100px"
                        />
                      </div>
                      <div>
                        <div class="pt-[10px]">
                          <amount-text :amount="item.amount" size="sm" />
                        </div>
                        <div class="py-[8px]">
                          <span v-if="item.type == 1">{{
                            $t("upms.tenant.perDay")
                          }}</span
                          ><span v-if="item.type == 2">{{
                            $t("upms.tenant.perMonth")
                          }}</span>
                          <span v-if="item.type == 3">{{
                            $t("upms.tenant.perYear")
                          }}</span>
                        </div>
                      </div>
                    </el-radio-button>
                  </el-radio-group>
                  <div
                    v-if="tenantPackageCostData.length == 0"
                    class="jl-text-tips"
                  >
                    {{ $t("upms.tenant.noData") }}
                  </div>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item
              :label="$t('upms.tenant.purchaseQuantity')"
              prop="count"
            >
              <el-input-number
                v-model="form.count"
                :min="1"
                :precision="0"
                :step="1"
                :max="99999"
                @change="quantityChange"
              />
              <div class="jl-text-tips ml-[10px]">
                {{ $t("upms.tenant.estimatedExpirationTime")
                }}{{ form.expireTime }}
              </div>
            </el-form-item>
            <el-form-item
              :label="$t('upms.tenant.paymentAmount')"
              prop="paymentPrice"
            >
              <amount-text :amount="form.paymentPrice" />
            </el-form-item>
            <el-form-item props="agreeToS">
              <el-checkbox v-model="form.agreeToS">
                <div class="flex items-center">
                  <div>{{ $t("upms.tenant.iHaveReadAndAgree") }}</div>
                  <el-button
                    link
                    plain
                    type="primary"
                    @click.stop="dialogVisible = true"
                    >{{ $t("upms.tenant.serviceAgreement") }}</el-button
                  >
                </div>
              </el-checkbox>
            </el-form-item>
            <el-row justify="center" style="width: 100%">
              <el-button type="primary" @click="onSubmit">{{
                $t("upms.tenant.buyNow")
              }}</el-button>
            </el-row>
          </div>

          <div v-if="activeName == 'third'">
            <tenant-package-recharge :tenantId="tenantInfoMy.id" isPay="1" />
            <el-row v-if="showHome" justify="center" style="width: 100%">
              <el-button type="primary" icon="House" @click="goHome">{{
                $t("commons.backHome")
              }}</el-button>
            </el-row>
          </div>
        </el-form>
      </div>
    </el-card>
    <!--      服务协议-->
  </div>
  <el-dialog
    v-model="dialogVisible"
    width="50%"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    @close="dialogVisible = false"
  >
    <div>
      <BaseEditor v-model:value="agreementContent" :disabled="true" />
    </div>
    <template #footer>
      <el-button type="primary" @click="dialogVisible = false">{{
        $t("upms.tenant.confirm")
      }}</el-button>
    </template>
  </el-dialog>

  <pay-qr-code
    ref="payQrCodeRef"
    :showBtn="false"
    :amount="form.paymentPrice"
    @onClose="closePayDialog"
    @changePayType="showPayDialog(form, $event)"
  />
</template>
<script lang="ts">
import {
  computed,
  getCurrentInstance,
  onMounted,
  onUnmounted,
  reactive,
  toRefs
} from "vue";
import dayjs from "dayjs";
import { unifiedPay, addObj, getObj } from "@/api/upms/tenantpackagerecharge";
import { getPage as getTenantPackagePage } from "@/api/upms/tenantpackage";
import { getPage as getTenantPackagePageCost } from "@/api/upms/tenantpackagecost";
import { getMyTenant } from "@/api/upms/tenant";
import { getObjByTypePlatform } from "@/api/upms/agreementconfig";
import TenantPackageRecharge from "@/views/upms/tenantpackagerecharge/index.vue";
import PayQrCode from "@/components/pay/pay-qrcode.vue";
import { useUserStoreHook } from "@/store/modules/user";
import BaseEditor from "@/components/editor/BaseEditor.vue";

export default {
  components: {
    PayQrCode,
    TenantPackageRecharge,
    BaseEditor
  },
  props: {
    showHome: {
      type: Boolean,
      default: false
    }
  },
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      agreementContent: "",
      activeName: "first",
      tenantInfoMy: {
        id: "",
        name: "",
        expireTime: "",
        packageId: ""
      },
      tenantPackageMyName: null,
      expireTimeDayMy: null, //到期天数
      expireTimeDayMyHour: null, //到期小时
      expireTimeDayMyHourTimer: null, // 到期小时定时器
      tenantPackageData: [],
      tenantPackage: {
        description: ""
      },
      tenantPackageCostData: [],
      tenantPackageCost: {
        type: "1",
        amount: 0
      },
      formRules: {
        packageId: [
          {
            required: true,
            message: proxy.$t("upms.tenant.selectPackage"),
            trigger: "change"
          }
        ],
        packageCostId: [
          {
            required: true,
            message: proxy.$t("upms.tenant.selectCost"),
            trigger: "change"
          }
        ],
        count: [
          {
            required: true,
            message: proxy.$t("upms.tenant.enterQuantity"),
            trigger: "change"
          }
        ],
        agreeToS: [
          {
            required: true,
            message: proxy.$t("upms.tenant.checkServiceTerms"),
            trigger: "change"
          }
        ]
      },
      form: {
        id: "",
        packageId: "",
        packageCostId: "",
        count: 1,
        paymentPrice: 0,
        agreeToS: false,
        expireTime: ""
      },
      dialogVisible: false
    });
    onMounted(async () => {
      await getMyTenantF();
      await getTenantPackage();
      getAgreementContent();
      tabChange();
    });
    // 套餐名称
    data.tenantPackageMyName = computed(() => {
      const name = data.tenantPackageData.find(item => {
        return item.id == data.tenantInfoMy.packageId;
      })?.name;
      return name ? name : "";
    });
    // 到期天数
    data.expireTimeDayMy = computed(() => {
      if (data.tenantInfoMy.expireTime) {
        const remainingDayTemp = dayjs(data.tenantInfoMy.expireTime).diff(
          dayjs(),
          "day"
        );
        if (remainingDayTemp == 0) {
          const remainingTimeTemp = dayjs(data.tenantInfoMy.expireTime).diff(
            dayjs()
          );
          if (remainingTimeTemp < 0) {
            return -1;
          }
        }
        return remainingDayTemp;
      }
      return 0;
    });

    // 获取当前平台充值协议套餐
    function getAgreementContent() {
      getObjByTypePlatform("1").then(response => {
        data.agreementContent = response.data?.agreementContent;
      });
    }
    // 获取当前租户信息
    function getMyTenantF() {
      getMyTenant({}).then(response => {
        data.tenantInfoMy = response.data;
        if (!data.tenantInfoMy.packageId) {
          data.activeName = "second";
        } else {
          data.form.packageId = data.tenantInfoMy.packageId;
        }
        expireTimeDayMyHourF();
      });
    }
    // 加载租户套餐
    async function getTenantPackage() {
      const res = await getTenantPackagePage({
        current: 1
      });
      data.tenantPackageData = res.data.records || [];
      if (data.tenantInfoMy.packageId) {
        data.form.packageId = data.tenantInfoMy.packageId;
        await getTenantPackageCost();
      } else if (data.tenantPackageData.length > 0) {
        //默认选中第一个
        data.form.packageId = data.tenantPackageData[0].id;
        await getTenantPackageCost();
      }
    }
    // 加载租户套餐费用
    async function getTenantPackageCost(packageId = data.form.packageId) {
      if (!packageId) {
        quantityChange();
        return;
      }
      data.tenantPackage = data.tenantPackageData.find(
        item => item.id === packageId
      );
      data.form.packageId = packageId;
      const res = await getTenantPackagePageCost({
        current: 1,
        packageId: packageId
      });
      data.tenantPackageCostData = res.data.records || [];
      if (data.tenantPackageCostData.length > 0) {
        data.form.packageCostId = data.tenantPackageCostData[0].id;
        data.tenantPackageCost = data.tenantPackageCostData[0];
      } else {
        data.form.packageCostId = "";
        data.tenantPackageCost = {
          type: "1",
          amount: 0
        };
      }

      quantityChange();
    }
    // 费用类型改变
    function changeTenantPackageCost() {
      data.tenantPackageCost = data.tenantPackageCostData.find(
        item => item.id === data.form.packageCostId
      );
      quantityChange();
    }
    // 数量改变
    function quantityChange() {
      if (!data.tenantPackageCost || !data.tenantPackageCost.amount) {
        data.form.paymentPrice = 0;
        data.form.expireTime = "";
        return;
      }
      data.form.paymentPrice = data.tenantPackageCost.amount * data.form.count;
      // 到期时间
      // 当前时间+1天
      let currentTime = dayjs().add(0, "days").format("YYYY-MM-DD");
      // 如果套餐与原有套餐相同就累加
      if (
        data.form.packageId == data.tenantInfoMy.packageId &&
        data.tenantInfoMy.expireTime
      ) {
        currentTime = data.tenantInfoMy.expireTime;
      }

      if (data.tenantPackageCost.type == "1") {
        data.form.expireTime = dayjs(currentTime)
          .add(data.form.count, "days")
          .format("YYYY-MM-DD");
      } else if (data.tenantPackageCost.type == "2") {
        data.form.expireTime = dayjs(currentTime)
          .add(data.form.count, "months")
          .format("YYYY-MM-DD");
      } else if (data.tenantPackageCost.type == "3") {
        data.form.expireTime = dayjs(currentTime)
          .add(data.form.count, "years")
          .format("YYYY-MM-DD");
      }
    }
    // 支付
    function onSubmit() {
      (proxy.$refs.elFormRef as any).validate((valid, fields) => {
        if (valid) {
          // 数量不能为0
          if (data.form.count <= 0) {
            proxy.$message({
              showClose: true,
              message: proxy.$t("upms.tenant.quantityCannotBeZero"),
              type: "error"
            });
            return;
          }
          // 必须勾选服务条款
          if (!data.form.agreeToS) {
            proxy.$message({
              showClose: true,
              message: proxy.$t("upms.tenant.agreeToServiceAgreement"),
              type: "warning"
            });
            return;
          }
          addObj({
            tenantId: data.tenantInfoMy.id,
            packageId: data.form.packageId,
            packageCostId: data.form.packageCostId,
            count: data.form.count,
            paymentPrice: data.form.paymentPrice
          }).then(res => {
            data.form.id = res.data.id;
            if (data.form.paymentPrice <= 0) {
              //直接调用支付,默认显示支付宝 1
              unifiedPay({
                paymentType: 1,
                id: res.data.id
              }).then(() => {
                // getPageF(data.page);
                // 刷新租户信息
                useUserStoreHook().refreshTenantInfo();
              });
            } else {
              // getPageF(data.page);
              (proxy.$refs.payQrCodeRef as any).onShow();
            }
          });
        } else {
          console.log("error submit!", fields);
        }
      });
    }
    // tab切换
    function tabChange() {
      if (data.activeName == "first") {
        //默认的套餐
        if (data.tenantPackageData.length > 0) {
          data.form.packageId = data.tenantInfoMy.packageId;
          getTenantPackageCost();
        }
      }
    }

    function showPayDialog(row, { paymentType, done }) {
      unifiedPay({
        paymentType: paymentType,
        id: row.id
      })
        .then(response => {
          let qrCode = null;
          if (response.code == 0) {
            if (paymentType == "1") {
              qrCode = response.data.codeUrl;
            } else if (paymentType == "2") {
              qrCode = response.data.qrCode;
            }
          } else {
            // 提示可能未配置支付
            proxy.$message({
              showClose: true,
              message: proxy.$t("upms.tenant.checkPaymentMethod"),
              type: "error"
            });
          }
          done(qrCode);
        })
        .catch(error => {
          console.log(error);
        });
    }

    function closePayDialog() {
      getObj(data.form.id).then(res => {
        const resData = res.data;
        if (resData && resData.isPay == "1") {
          proxy.$message({
            showClose: true,
            message: proxy.$t("upms.tenant.paymentSuccess"),
            type: "success"
          });
          data.activeName = "third";
          // 刷新页面数据
          getMyTenantF();
          getTenantPackage();
          useUserStoreHook().refreshTenantInfo();
        }
      });
    }

    function expireTimeDayMyHourF() {
      const remainingTimeTemp = dayjs(data.tenantInfoMy.expireTime).diff(
        dayjs()
      );
      if (remainingTimeTemp && remainingTimeTemp < 0) {
        // data.expireTimeDayMy = -1;
      } else {
        // 启动计时器
        data.expireTimeDayMyHourTimer = setInterval(() => {
          let remainingTime = dayjs(data.tenantInfoMy.expireTime).diff(dayjs());
          // 计算剩余的天数、小时、分钟和秒钟
          // const days = Math.floor(remainingTime / (24 * 60 * 60 * 1000));
          // remainingTime -= days * 24 * 60 * 60 * 1000;
          const hours = Math.floor(remainingTime / (60 * 60 * 1000));
          remainingTime -= hours * 60 * 60 * 1000;
          const minutes = Math.floor(remainingTime / (60 * 1000));
          remainingTime -= minutes * 60 * 1000;
          const seconds = Math.floor(remainingTime / 1000);

          // 将剩余时间格式化为适当的格式（例如：天、小时、分钟和秒）
          data.expireTimeDayMyHour = `${hours
            .toString()
            .padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${seconds
            .toString()
            .padStart(2, "0")}`;
          // 如果倒计时结束，清除计时器
          if (remainingTime <= 0) {
            if (data.expireTimeDayMyHourTimer)
              clearInterval(data.expireTimeDayMyHourTimer);
          }
        }, 1000); // 每秒更新一次倒计时显示
      }
    }
    onUnmounted(() => {
      // 停止计时器
      if (data.expireTimeDayMyHourTimer)
        clearInterval(data.expireTimeDayMyHourTimer);
    });

    function goHome() {
      window.location.href = "/";
    }

    return {
      ...toRefs(data),
      changeTenantPackageCost,
      getTenantPackageCost,
      showPayDialog,
      closePayDialog,
      tabChange,
      onSubmit,
      goHome,
      quantityChange
    };
  }
};
</script>
<style lang="scss" scoped>
.radio-check-item {
  &::before {
    position: absolute;
    inset: 0;
    z-index: 2;
    content: "";
    border: 2px solid #67c23a;
  }

  // 右上角勾选图标
  .icon-check {
    position: absolute;
    top: 2px;
    right: 2px;
    z-index: 3;
    width: 16px !important;
    height: 16px !important;
    border-radius: 50% !important;
  }
}

.title {
  margin-bottom: 20px;
  font-size: 18px;
  font-weight: 900;
  color: #000;
  text-align: center;
}

.title-one {
  font-size: 15px;
  font-weight: 900;
  color: #111;
}

.title-two {
  font-size: 15px;
  font-weight: 900;
  line-height: 40px;
  color: #111;
}

:deep(.el-tabs__nav-wrap::after) {
  width: 0 !important;
}

:deep(.el-tabs__active-bar) {
  height: 40px;
  background-color: rgb(30 32 35 / 45%);
  border-radius: 5px;
  opacity: 0.2;
}
</style>
