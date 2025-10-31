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
      label: $t("upms.pagedevisetemplate.id"),
      prop: "id",
      sortable: true,
      rules: [
        {
          required: true,
          message: $t("upms.pagedevisetemplate.id") + $t("commons.notNull"),
          trigger: "blur"
        },

        {
          max: 32,
          message: $t("commons.lengthTips", { length: 32 })
        }
      ]
    },

    {
      label: $t("upms.pagedevisetemplate.createTime"),
      prop: "createTime",
      sortable: true,
      rules: [
        {
          required: true,
          message:
            $t("upms.pagedevisetemplate.createTime") + $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    },

    {
      label: $t("upms.pagedevisetemplate.updateTime"),
      prop: "updateTime",
      sortable: true,
      rules: [
        {
          required: true,
          message:
            $t("upms.pagedevisetemplate.updateTime") + $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    },

    {
      label: $t("upms.pagedevisetemplate.pageType"),
      prop: "pageType",
      sortable: true,
      rules: [
        {
          required: true,
          message:
            $t("upms.pagedevisetemplate.pageType") + $t("commons.notNull"),
          trigger: "blur"
        },

        {
          max: 300,
          message: $t("commons.lengthTips", { length: 300 })
        }
      ]
    },

    {
      label: $t("upms.pagedevisetemplate.pageName"),
      prop: "pageName",
      sortable: true,
      rules: [
        {
          required: true,
          message:
            $t("upms.pagedevisetemplate.pageName") + $t("commons.notNull"),
          trigger: "blur"
        },

        {
          max: 200,
          message: $t("commons.lengthTips", { length: 200 })
        }
      ]
    },

    {
      label: $t("upms.pagedevisetemplate.pageComponent"),
      prop: "pageComponent",
      sortable: true,
      rules: [
        {
          required: true,
          message:
            $t("upms.pagedevisetemplate.pageComponent") + $t("commons.notNull"),
          trigger: "blur"
        },

        {
          max: 4294967295,
          message: $t("commons.lengthTips", { length: 4294967295 })
        }
      ]
    },

    {
      label: $t("upms.pagedevisetemplate.clientType"),
      prop: "clientType",
      sortable: true,
      rules: [
        {
          required: true,
          message:
            $t("upms.pagedevisetemplate.clientType") + $t("commons.notNull"),
          trigger: "blur"
        },

        {
          max: 10,
          message: $t("commons.lengthTips", { length: 10 })
        }
      ]
    },

    {
      label: $t("upms.pagedevisetemplate.pageImg"),
      prop: "pageImg",
      sortable: true,
      rules: [
        {
          max: 500,
          message: $t("commons.lengthTips", { length: 500 })
        }
      ]
    },

    {
      label: $t("upms.pagedevisetemplate.pageDesc"),
      prop: "pageDesc",
      sortable: true,
      rules: [
        {
          max: 100,
          message: $t("commons.lengthTips", { length: 100 })
        }
      ]
    }
  ]
};
