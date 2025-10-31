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
  excelBtn: true,
  printBtn: false,
  viewBtn: true,
  searchMenuSpan: 6,
  labelWidth: 110,
  searchGutter: 50,
  searchLabelPosition: "left",
  column: [
    {
      label: $t("upms.loglogin.createId"),
      prop: "createId",
      sortable: true
    },
    {
      label: $t("upms.loglogin.createBy"),
      prop: "createBy",
      searchLabelWidth: 110,
      sortable: true,
      search: true
    },
    {
      label: $t("commons.createTime"),
      prop: "createTime",
      sortable: true
    },
    {
      label: $t("upms.loglogin.remoteAddr"),
      prop: "remoteAddr",
      sortable: true
    },
    {
      label: $t("upms.loglogin.address"),
      prop: "address",
      sortable: true
    },
    {
      label: $t("upms.loglogin.userAgent"),
      prop: "userAgent",
      sortable: true,
      overHidden: true
    },
    {
      label: $t("upms.loglogin.requestUri"),
      prop: "requestUri"
    },
    {
      label: $t("commons.type"),
      prop: "type",
      type: "select",
      sortable: true,
      dicUrl: "/upms/dict/type/log_type",
      search: true
    },
    {
      label: $t("upms.loglogin.grantType"),
      prop: "grantType",
      type: "select",
      searchLabelWidth: 110,
      sortable: true,
      dicUrl: "/upms/dict/type/authorized_grant_types",
      search: true
    },
    {
      label: $t("upms.loglogin.exception"),
      prop: "exception"
    }
  ]
};
