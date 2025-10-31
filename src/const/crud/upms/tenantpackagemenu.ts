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
      label: $t("upms.tenantpackagemenu.packageId"),
      prop: "packageId",
      sortable: true,
      rules: [
        {
          required: true,
          message:
            $t("upms.tenantpackagemenu.packageId") + $t("commons.notNull"),
          trigger: "blur"
        },
        {
          max: 32,
          message: $t("commons.lengthTips", { length: 32 })
        }
      ]
    },
    {
      label: $t("commons.createTime"),
      prop: "createTime",
      sortable: true,
      rules: []
    },
    {
      label: $t("upms.tenantpackagemenu.updateTime"),
      prop: "updateTime",
      sortable: true,
      rules: []
    },
    {
      label: $t("upms.tenantpackagemenu.menuIds"),
      prop: "menuIds",
      sortable: true,
      rules: [
        {
          required: true,
          message: $t("upms.tenantpackagemenu.menuIds") + $t("commons.notNull"),
          trigger: "blur"
        },
        {
          max: 5000,
          message: $t("commons.lengthTips", { length: 5000 })
        }
      ]
    }
  ]
};
