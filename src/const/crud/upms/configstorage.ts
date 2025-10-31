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

const columns = [
  {
    label: $t("upms.configstorage.storageType"),
    prop: "storageType",
    type: "select",
    span: 13,
    dicUrl: "/upms/dict/type/storage_type",
    rules: [
      {
        required: true,
        message: $t("upms.configstorage.selectStorageType"),
        trigger: "blur"
      }
    ]
  },
  {
    label: "endpoint",
    prop: "endpoint",
    span: 13,
    rules: [
      {
        required: true,
        message: $t("upms.configstorage.endpointRequired"),
        trigger: "blur"
      }
    ]
  },
  {
    label: "accessKeyId",
    prop: "accessKeyId",
    span: 13,
    rules: [
      {
        required: true,
        message: $t("upms.configstorage.accessKeyIdRequired"),
        trigger: "blur"
      }
    ]
  },
  {
    label: "accessKeySecret",
    prop: "accessKeySecret",
    span: 13,
    type: "password",
    rules: [
      {
        required: true,
        message: $t("upms.configstorage.accessKeySecretRequired"),
        trigger: "blur"
      }
    ]
  },
  {
    label: "bucket",
    prop: "bucket",
    span: 13,
    rules: [
      {
        required: true,
        message: $t("upms.configstorage.bucketRequired"),
        trigger: "blur"
      }
    ]
  },
  {
    label: $t("upms.configstorage.imageWatermark"),
    span: 13,
    prop: "waterMarkContent"
  }
];
//  系统管理用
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
  labelWidth: 150,
  labelPosition: "left",
  column: columns
};
//  平台管理页面用
export const tableOption2 = {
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
  labelWidth: 150,
  labelPosition: "left",
  group: [
    {
      icon: "el-icon-s-order",
      label: $t("commons.baseInfo"),
      prop: "group1",
      column: [
        {
          label: $t("upms.configstorage.storageType"),
          prop: "storageType",
          type: "select",
          span: 13,
          dicUrl: "/upms/dict/type/storage_type",
          rules: [
            {
              required: true,
              message: $t("upms.configstorage.selectStorageType"),
              trigger: "blur"
            }
          ]
        },
        {
          label: "endpoint",
          prop: "endpoint",
          span: 13,
          rules: [
            {
              required: true,
              message: $t("upms.configstorage.endpointRequired"),
              trigger: "blur"
            }
          ]
        },
        {
          label: "accessKeyId",
          prop: "accessKeyId",
          span: 13,
          rules: [
            {
              required: true,
              message: $t("upms.configstorage.accessKeyIdRequired"),
              trigger: "blur"
            }
          ]
        },
        {
          label: "accessKeySecret",
          prop: "accessKeySecret",
          span: 13,
          type: "password",
          rules: [
            {
              required: true,
              message: $t("upms.configstorage.accessKeySecretRequired"),
              trigger: "blur"
            }
          ]
        },
        {
          label: "bucket",
          prop: "bucket",
          span: 13,
          rules: [
            {
              required: true,
              message: $t("upms.configstorage.bucketRequired"),
              trigger: "blur"
            }
          ]
        }
      ]
    },
    {
      icon: "el-icon-picture",
      label: $t("upms.configstorage.imageConfiguration"),
      prop: "group2",
      column: [
        {
          label: $t("upms.configstorage.imageWatermark"),
          span: 13,
          prop: "waterMarkContent"
        }
      ]
    }
  ]
};
