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
  index: true,
  indexLabel: $t("commons.indexLabel"),
  indexWidth: 80,
  stripe: true,
  menuAlign: "center",
  align: "center",
  viewBtn: true,
  delBtn: true,
  addBtn: false,
  editBtn: false,
  excelBtn: true,
  printBtn: false,
  selection: true,
  menuType: "text",
  searchMenuSpan: 6,
  column: [
    {
      label: $t("upms.token.userId"),
      prop: "userId",
      hide: true,
      sortable: true,
      align: "center"
    },
    {
      label: $t("upms.token.username"),
      prop: "username",
      align: "center"
    },
    {
      label: $t("upms.token.accessToken"),
      prop: "accessToken",
      align: "center",
      overHidden: true
    },
    {
      label: $t("commons.type"),
      prop: "tokenType",
      sortable: true,
      hide: true,
      align: "center"
    },
    {
      label: $t("upms.token.expiresAt"),
      prop: "expiresAt",
      sortable: true,
      align: "center"
    }
  ]
};
