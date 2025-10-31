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
    <el-button v-if="showBtn" text @click="onShow" type="primary">{{
      btnText
    }}</el-button>
    <!-- 自定义内容 -->
    <div @click="onShow">
      <slot />
    </div>
    <el-dialog
      v-model="payDialog"
      :title="$t('components.pay.selectPayment')"
      :before-close="beforeClose"
      :append-to-body="true"
      width="30%"
    >
      <div v-if="amount" class="flex-c">
        {{ $t("components.pay.pleasePay")
        }}<amount-text class="mx-2" :amount="amount" size="xl" />{{
          $t("components.pay.yuan")
        }}
      </div>
      <el-row justify="center">
        <el-radio-group
          v-model="paymentType"
          size="large"
          @change="payTypeChange"
        >
          <el-radio value="2" border>
            <el-row align="middle" justify="center">
              <FontIcon
                class="mr-[6px]"
                icon="jl_zhifubaozhifu"
                font-size="24px"
                style="color: #2d8cf0"
              />
              <div>{{ $t("components.pay.alipay") }}</div>
            </el-row>
          </el-radio>
          <el-radio value="1" border>
            <el-row align="middle" justify="center">
              <FontIcon
                class="mr-[6px]"
                icon="jl_weixin"
                font-size="24px"
                style="color: #4caf50"
              />
              <div>{{ $t("components.pay.wechat") }}</div>
            </el-row>
          </el-radio>
        </el-radio-group>
      </el-row>
      <el-row justify="center" style="min-height: 280px; margin-top: 10px">
        <div v-loading="loading" class="relative text-center">
          <div v-if="payQrCode && payQrCode != 'error'" class="text-center">
            <vue-qr
              :logoSrc="
                paymentType == '2' ? '/img/alipay.png' : '/img/wxpay.png'
              "
              :text="payQrCode"
              :logoScale="0.15"
              :logoMargin="5"
              :logoCornerRadius="0"
              :size="280"
            />
            <div>{{ $t("components.pay.payTip") }}</div>
          </div>
          <div v-else>
            <p>{{ $t("components.pay.selectPaymentTip") }}</p>
          </div>
        </div>
        <br />
      </el-row>
    </el-dialog>
  </div>
</template>
<script lang="ts">
import { useI18n } from "@/locales/setupI18n";
const { $t } = useI18n();
import VueQr from "vue-qr/src/packages/vue-qr.vue";
import { reactive, toRefs } from "vue";
import { priceToThousands } from "@pureadmin/utils";
export default {
  components: {
    VueQr
  },
  props: {
    needBeforeClose: {
      // 是否需要阻塞关闭, 如果阻塞，则需要监听onClose事件
      type: Boolean,
      default: false
    },
    showBtn: {
      // 是否显示按钮
      type: Boolean,
      default: true
    },
    btnText: {
      // 按钮文字
      type: String,
      default: $t("components.pay.pay")
    },
    amount: {
      // 金额（仅仅用于显示）
      type: [String, Number],
      default: ""
    }
  },
  setup(props, context) {
    const data = reactive({
      payDialog: false,
      loading: false,
      payQrCode: "",
      paymentType: "2" // 支付方式 1 支付宝 2 微信
    });

    // 阻塞关闭
    function beforeClose(done) {
      // 阻塞方法
      if (props.needBeforeClose) {
        context.emit("beforeClose", () => {
          context.emit("onClose");
          done();
        });
      } else {
        context.emit("onClose");
        done();
      }
    }

    // 关闭弹窗
    function onClose() {
      data.payDialog = false;
      context.emit("onClose");
    }

    // 显示弹窗
    function onShow() {
      payTypeChange();
      context.emit("onShow");
    }
    // 显示弹窗 外部调用用
    function onShowPayDialog(qrCode) {
      data.payQrCode = qrCode;
      data.payDialog = true;
      context.emit("onShow");
    }

    // 支付方式改变
    function payTypeChange() {
      data.loading = true;
      data.payQrCode = null;
      //传参处理后回调
      context.emit("changePayType", {
        paymentType: data.paymentType,
        done: qrCode => {
          data.payQrCode = qrCode;
          data.payDialog = true;
          data.loading = false;
        }
      });
    }
    return {
      ...toRefs(data),
      priceToThousands,
      payTypeChange,
      onShowPayDialog,
      onShow,
      beforeClose,
      onClose
    };
  }
};
</script>
