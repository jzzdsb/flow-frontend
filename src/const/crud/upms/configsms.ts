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
  labelWidth: 100,
  labelPosition: "left",
  group: [
    {
      icon: "el-icon-s-order",
      label: $t("upms.configsms.accountConfiguration"),
      prop: "group1",
      column: [
        {
          label: "regionId",
          prop: "regionId",
          sortable: true,
          labelWidth: 150,
          span: 13,
          type: "select",
          filterable: true,
          placeholder: $t("commons.selectInput"),
          allowCreate: true,
          dicData: [
            {
              label: "cn-hangzhou",
              value: "cn-hangzhou"
            }
          ],
          rules: [
            {
              required: true,
              message: $t("upms.configsms.enterRegionId"),
              trigger: "change"
            },
            {
              max: 64,
              message: $t("upms.configsms.maxLength64")
            }
          ]
        },
        {
          label: "access_key",
          prop: "accessKeyId",
          labelWidth: 150,
          span: 13,
          sortable: true,
          rules: [
            {
              required: true,
              message: $t("upms.configsms.enterAccessKey"),
              trigger: "blur"
            },
            {
              max: 64,
              message: $t("upms.configsms.maxLength64")
            }
          ]
        },
        {
          label: "access_secret",
          prop: "accessKeySecret",
          labelWidth: 150,
          span: 13,
          sortable: true,
          rules: [
            {
              required: true,
              message: $t("upms.configsms.enterAccessSecret"),
              trigger: "blur"
            },
            {
              max: 64,
              message: $t("upms.configsms.maxLength64")
            }
          ]
        }
      ]
    },
    {
      icon: "el-icon-s-finance",
      label: $t("upms.configsms.templateConfiguration"),
      prop: "group2",
      column: [
        {
          label: "",
          prop: "templates",
          formslot: true,
          span: 24
        }
      ]
    }
  ]
};
