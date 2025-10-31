/**
 * Copyright (C) 2024
 * All rights reserved, Designed By GcbdNovaX
 * 注意：
 * 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
 * 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
 * 一经发现盗用、分享等行为，将追究法律责任，后果自负
 */
import { useI18n } from "@/locales/setupI18n";
const { $t } = useI18n();
export const tableOption = {
  dialogDrag: true,
  border: true,
  indexLabel: $t("commons.indexLabel"),
  stripe: true,
  menuAlign: "center",
  align: "center",
  menuType: "text",
  searchShow: false,
  viewBtn: true,
  searchMenuSpan: 6,
  labelWidth: 150,
  labelPosition: "left",
  group: [
    {
      icon: "el-icon-s-order",
      label: "QQ",
      prop: "group1",
      span: 13,
      column: [
        {
          label: $t("upms.thirdpartyconfig.qqAppId"),
          prop: "qqAppId",
          rules: [
            {
              required: true,
              message: $t("upms.thirdpartyconfig.qqAppIdRequired"),
              trigger: "blur"
            }
          ]
        },
        {
          label: $t("upms.thirdpartyconfig.qqAppKey"),
          prop: "qqAppKey",
          rules: [
            {
              required: true,
              message: $t("upms.thirdpartyconfig.qqAppKeyRequired"),
              trigger: "blur"
            }
          ]
        }
      ]
    },
    {
      icon: "el-icon-s-order",
      label: $t("upms.thirdpartyconfig.wechat"),
      prop: "group2",
      span: 13,
      column: [
        {
          label: $t("upms.thirdpartyconfig.wechatAppId"),
          prop: "wxAppId",
          rules: [
            {
              required: true,
              message: $t("upms.thirdpartyconfig.wechatAppIdRequired"),
              trigger: "blur"
            }
          ]
        },
        {
          label: $t("upms.thirdpartyconfig.wechatAppSecret"),
          prop: "wxAppSecret",
          rules: [
            {
              required: true,
              message: $t("upms.thirdpartyconfig.wechatAppSecretRequired"),
              trigger: "blur"
            }
          ]
        }
      ]
    }
  ]
};
