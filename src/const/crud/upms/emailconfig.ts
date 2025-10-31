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
  labelWidth: 180,
  labelPosition: "left",
  column: [
    {
      label: $t("upms.emailconfig.mailSmtpHost"),
      prop: "mailSmtpHost",
      span: 13,
      rules: [
        {
          required: true,
          message: $t("upms.emailconfig.mailSmtpHost") + $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.emailconfig.mailSmtpUsername"),
      prop: "mailSmtpUsername",
      span: 13,
      rules: [
        {
          required: true,
          message:
            $t("upms.emailconfig.mailSmtpUsername") + $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.emailconfig.mailSmtpPassword"),
      prop: "mailSmtpPassword",
      span: 13,
      rules: [
        {
          required: true,
          message:
            $t("upms.emailconfig.mailSmtpPassword") + $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.emailconfig.siteName"),
      prop: "siteName",
      span: 13,
      rules: [
        {
          required: true,
          message: $t("upms.emailconfig.siteName") + $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    }
  ]
};
