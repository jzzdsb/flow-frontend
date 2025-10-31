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
  menuWidth: 150,
  align: "center",
  refreshBtn: true,
  showColumnBtn: false,
  addBtn: false,
  editBtn: false,
  viewBtn: true,
  excelBtn: true,
  printBtn: false,
  menuType: "text",
  searchShow: false,
  searchMenuSpan: 6,
  labelWidth: 110,
  searchGutter: 30,
  searchLabelPosition: "left",
  props: {
    label: "label",
    value: "value"
  },
  column: [
    {
      label: $t("commons.type"),
      prop: "type",
      type: "select",
      sortable: true,
      dicUrl: "/upms/dict/type/log_type",
      search: true
    },
    {
      label: $t("upms.log.title"),
      prop: "title"
    },
    {
      label: $t("upms.log.remoteAddr"),
      prop: "remoteAddr"
    },
    {
      label: $t("upms.log.requestUri"),
      prop: "requestUri"
    },
    {
      label: $t("upms.log.method"),
      prop: "method",
      type: "select",
      sortable: true,
      dicUrl: "/upms/dict/type/request_method",
      search: true
    },
    {
      label: $t("upms.log.createBy"),
      sortable: true,
      searchLabelWidth: 100,
      prop: "createBy",
      search: true
    },
    {
      label: $t("upms.log.serviceId"),
      sortable: true,
      prop: "serviceId",
      hide: true
    },
    {
      width: 80,
      label: $t("upms.log.time"),
      prop: "time"
    },
    {
      width: 150,
      label: $t("commons.createTime"),
      prop: "createTime",
      type: "datetime",
      sortable: true,
      format: "YYYY-MM-DD HH:mm",
      valueFormat: "YYYY-MM-DD HH:mm:ss"
    },
    {
      label: $t("upms.log.exception"),
      prop: "exception"
    }
  ]
};
