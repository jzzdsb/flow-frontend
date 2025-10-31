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
  addBtn: false,
  menu: false,
  excelBtn: true,
  printBtn: false,
  viewBtn: true,
  searchMenuSpan: 6,
  labelWidth: 60,
  searchGutter: 30,
  searchLabelPosition: "left",
  column: [
    {
      label: $t("commons.createTime"),
      prop: "createTime",
      sortable: true,
      rules: []
    },
    {
      label: $t("upms.tenantpackagerecharge.tenantId"),
      prop: "tenantId",
      search: true,
      type: "select",
      sortable: true,
      display: false,
      props: {
        label: "name",
        value: "id"
      },
      dicUrl: "/upms/tenant/list"
    },
    {
      label: $t("upms.tenantpackagerecharge.packageId"),
      prop: "packageId",
      search: true,
      type: "select",
      searchLabelWidth: 120,
      display: false,
      props: {
        label: "name",
        value: "id"
      },
      dicUrl: "/upms/tenantpackage/list"
    },
    {
      label: $t("upms.tenantpackagerecharge.packageCostId"),
      prop: "packageCostId",
      sortable: true,
      display: false,
      slot: true,
      props: {
        label: "type",
        value: "id"
      },
      dicUrl: "/upms/tenantpackagecost/list"
    },
    {
      label: $t("upms.tenantpackagerecharge.count"),
      prop: "count",
      sortable: true,
      rules: [
        {
          required: true,
          message:
            $t("upms.tenantpackagerecharge.count") + $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.tenantpackagerecharge.paymentPrice"),
      prop: "paymentPrice",
      sortable: true,
      rules: [
        {
          required: true,
          message:
            $t("upms.tenantpackagerecharge.paymentPrice") +
            $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.tenantpackagerecharge.isPay"),
      prop: "isPay",
      type: "select",
      sortable: true,
      display: false,
      search: true,
      dicData: [
        {
          label: "未支付",
          value: "0"
        },
        {
          label: "已支付",
          value: "1"
        }
      ],
      html: true,
      formatter: val => {
        if (val.isPay == "0") {
          return '<b style="color:red">' + "未支付" + "</b>";
        } else {
          return '<b style="color:green">' + "已支付" + "</b>";
        }
      }
    },
    {
      label: $t("upms.tenantpackagerecharge.paymentType"),
      prop: "paymentType",
      type: "select",
      search: true,
      searchLabelWidth: 120,
      sortable: true,
      display: false,
      dicData: [
        {
          label: "微信支付",
          value: "1"
        },
        {
          label: "支付宝",
          value: "2"
        }
      ]
    },
    {
      label: $t("upms.tenantpackagerecharge.paymentTime"),
      prop: "paymentTime",
      sortable: true,
      rules: []
    },
    {
      label: $t("upms.tenantpackagerecharge.transactionId"),
      prop: "transactionId",
      sortable: true,
      rules: [
        {
          max: 32,
          message: $t("commons.lengthTips", { length: 32 })
        }
      ]
    },
    {
      label: $t("upms.tenantpackagerecharge.tradeNo"),
      prop: "tradeNo",
      sortable: true,
      rules: [
        {
          max: 32,
          message: $t("commons.lengthTips", { length: 32 })
        }
      ]
    }
  ]
};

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
  addBtn: false,
  menu: false,
  searchMenuSpan: 6,
  labelWidth: 110,
  column: [
    {
      label: $t("commons.createTime"),
      prop: "createTime",
      sortable: true,
      rules: []
    },
    {
      label: $t("upms.tenant.tenantPackage"),
      prop: "packageId",
      type: "select",
      editDisplay: false,
      slot: true,
      rules: [
        {
          required: true,
          message: $t("upms.tenant.tenantPackageRequired"),
          trigger: "blur"
        },
        {
          max: 64,
          message: $t("upms.configsms.maxLength64")
        }
      ],
      props: {
        label: "name",
        value: "id"
      },
      dicUrl: "/upms/tenantpackage/list"
    },

    {
      label: $t("upms.tenantpackagerecharge.tenantPackageCost"),
      prop: "packageCostId",
      sortable: true,
      display: false,
      slot: true,
      props: {
        label: "type",
        value: "id"
      },
      dicUrl: "/upms/tenantpackagecost/list"
    },
    {
      label: $t("upms.tenantpackagerecharge.quantity"),
      prop: "count",
      sortable: true,
      rules: [
        {
          required: true,
          message: $t("upms.tenantpackagerecharge.enterQuantity"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.tenantpackagerecharge.paymentAmount"),
      prop: "paymentPrice",
      sortable: true,
      rules: [
        {
          required: true,
          message: $t("upms.tenantpackagerecharge.enterPaymentAmount"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.tenantpackagerecharge.isPaid"),
      prop: "isPay",
      sortable: true,
      rules: []
    },
    {
      label: "支付类型",
      prop: "paymentType",
      rules: []
    },
    {
      label: $t("upms.tenantpackagerecharge.paymentTime"),
      prop: "paymentTime",
      sortable: true,
      rules: []
    },
    {
      label: $t("upms.tenantpackagerecharge.paymentTransactionID"),
      prop: "transactionId",
      rules: [
        {
          max: 32,
          message: $t("commons.lengthTips", { length: 32 })
        }
      ]
    },
    {
      label: $t("upms.tenantpackagerecharge.merchantOrderNumber"),
      prop: "tradeNo",
      rules: [
        {
          max: 32,
          message: $t("commons.lengthTips", { length: 32 })
        }
      ]
    }
  ]
};
