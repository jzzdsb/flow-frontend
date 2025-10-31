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
export default {
  menu: false,
  addBtn: false,
  page: false,
  border: true,
  expand: true,
  refreshBtn: false,
  headerAlign: "center",
  column: [
    {
      label: $t("commons.type"),
      prop: "type",
      width: 80,
      align: "center",
      slot: true,
      dicData: [
        {
          label: "bug",
          value: "error"
        }
      ]
    },
    {
      label: $t("logs.logs.url"),
      width: 200,
      prop: "url",
      overHidden: true
    },
    {
      label: $t("logs.logs.message"),
      prop: "message",
      overHidden: true
    },
    {
      label: $t("logs.logs.stack"),
      prop: "stack",
      hide: true
    },
    {
      label: $t("logs.logs.time"),
      align: "center",
      prop: "time",
      width: 200
    }
  ]
};
