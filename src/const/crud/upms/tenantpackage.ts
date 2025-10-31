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
  labelPosition: "left",
  column: [
    {
      label: $t("upms.tenantpackage.name"),
      prop: "name",
      span: 11,
      sortable: true,
      rules: [
        {
          required: true,
          message: $t("upms.tenantpackage.name") + $t("commons.notNull"),
          trigger: "blur"
        },
        {
          max: 255,
          message: $t("commons.lengthTips", { length: 255 })
        }
      ]
    },
    {
      label: $t("upms.tenantpackage.mallMode"),
      prop: "mallMode",
      sortable: true,
      span: 12,
      searchLabelWidth: 100,
      type: "select",
      search: true,
      editDisabled: true,
      dicData: [
        {
          label: $t("upms.tenantpackage.singleStoreMode"),
          value: "1"
        },
        {
          label: $t("upms.tenantpackage.multiStoreMode"),
          value: "2"
        }
      ],
      rules: [
        {
          required: true,
          message: $t("upms.tenantpackage.mallMode") + $t("commons.notNull"),
          trigger: "blur"
        },
        {
          max: 1,
          message: $t("commons.lengthTips", { length: 1 })
        }
      ]
    },
    {
      label: $t("commons.createTime"),
      prop: "createTime",
      sortable: true,
      display: false,
      rules: []
    },
    {
      label: $t("upms.tenantpackage.updateTime"),
      prop: "updateTime",
      sortable: true,
      display: false,
      rules: []
    },
    {
      label: $t("upms.tenantpackage.description"),
      prop: "description",
      type: "textarea",
      span: 11,
      sortable: true,
      rules: [
        {
          max: 65535,
          message: $t("commons.lengthTips", { length: 65535 })
        }
      ]
    }
  ]
};
