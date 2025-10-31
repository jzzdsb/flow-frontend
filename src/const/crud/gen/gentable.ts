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
  column: [
    {
      label: $t("gen.gentable.id"),
      prop: "id",
      sortable: true
    },
    {
      label: $t("commons.createTime"),
      prop: "createTime",
      sortable: true
    },
    {
      label: $t("commons.updateTime"),
      prop: "updateTime",
      sortable: true
    },
    {
      label: $t("gen.gentable.createId"),
      prop: "createId",
      sortable: true
    },
    {
      label: $t("gen.gentable.tableName"),
      prop: "tableName",
      sortable: true
    },
    {
      label: $t("gen.gentable.tableComment"),
      prop: "tableComment",
      sortable: true
    },
    {
      label: $t("gen.gentable.packageName"),
      prop: "packageName",
      sortable: true
    },
    {
      label: $t("gen.gentable.moduleName"),
      prop: "moduleName",
      sortable: true
    },
    {
      label: $t("gen.gentable.author"),
      prop: "author",
      sortable: true
    },
    {
      label: $t("gen.gentable.tablePrefix"),
      prop: "tablePrefix",
      sortable: true
    }
  ]
};
