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
  stripe: true,
  menuAlign: "center",
  align: "center",
  showColumnBtn: false,
  viewBtn: true,
  menuType: "text",
  searchShow: false,
  searchMenuSpan: 6,
  labelWidth: 110,
  searchGutter: 50,
  searchLabelPosition: "right",
  column: [
    {
      label: $t("commons.type"),
      prop: "type",
      search: true,
      rules: [
        {
          required: true,
          message: $t("upms.dict.type") + $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.dict.description"),
      prop: "description",
      rules: [
        {
          required: true,
          message: $t("upms.dict.description") + $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    },
    {
      width: 150,
      label: $t("commons.createTime"),
      prop: "createTime",
      type: "datetime",
      addDisplay: false,
      editDisabled: true,
      sortable: true
    }
  ]
};

export const tableOption2 = {
  border: true,
  stripe: true,
  menuAlign: "center",
  align: "center",
  refreshBtn: true,
  showColumnBtn: false,
  height: 500,
  column: [
    {
      label: $t("upms.dict.dataValue"),
      prop: "value",
      rules: [
        {
          required: true,
          message: $t("upms.dict.enterDataValue"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.dict.tagName"),
      prop: "label",
      rules: [
        {
          required: true,
          message: $t("upms.dict.enterTagName"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("mall.grouponinfo.sort"),
      prop: "sort",
      type: "number",
      rules: [
        {
          required: true,
          message: $t("upms.dict.enterSorting"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.dict.description"),
      prop: "description",
      rules: [
        {
          required: true,
          message: $t("upms.dict.description"),
          trigger: "blur"
        }
      ]
    }
  ]
};
