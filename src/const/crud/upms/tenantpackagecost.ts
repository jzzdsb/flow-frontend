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
  column: [
    {
      label: $t("upms.tenantpackagecost.img"),
      type: "upload",
      prop: "img",
      dataType: "string",
      action: "/upms/file/upload/out?fileType=image&dir=tenantapply/",
      limit: 1,
      listType: "picture-card",
      propsHttp: {
        url: "link"
      },
      rules: [
        {
          required: true,
          message: $t("upms.tenantpackagecost.img") + $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.tenantpackagecost.type"),
      prop: "type",
      type: "select",
      sortable: true,
      editDisabled: true,
      rules: [
        {
          required: true,
          message: $t("upms.tenantpackagecost.type") + $t("commons.notNull"),
          trigger: "blur"
        },
        {
          max: 1,
          message: $t("commons.lengthTips", { length: 1 })
        }
      ],
      dicData: [
        {
          label: $t("upms.tenantpackagecost.oneDay"),
          value: "1"
        },
        {
          label: $t("upms.tenantpackagecost.oneMonth"),
          value: "2"
        },
        {
          label: $t("upms.tenantpackagecost.oneYear"),
          value: "3"
        }
      ]
    },
    {
      label: $t("upms.tenantpackagecost.amount"),
      prop: "amount",
      type: "number",
      sortable: true,
      min: 0.01,
      precision: 2,
      rules: [
        {
          required: true,
          message: $t("upms.tenantpackagecost.amount") + $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    }
  ]
};
