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
import { getObj } from "@/api/upms/h5portaldomain";

const validateDomain = (rule, value, callback) => {
  const pattern =
    /^(?:(?:[a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9-]*[a-zA-Z0-9])\.)+[a-zA-Z]{2,}$/;
  // localhost排除,方便测试
  if (!pattern.test(value)) {
    //匹配不成功
    callback(new Error($t("upms.h5portaldomain.domainFormatError")));
    return;
  }
  getObj(value).then(response => {
    const data = response.data;
    if (data && data.id) {
      callback(new Error($t("upms.h5portaldomain.domainExist")));
    } else {
      callback();
    }
  });
};
export const tableOption = {
  dialogDrag: true,
  border: true,
  indexLabel: $t("commons.indexLabel"),
  stripe: true,
  dialogWidth: "40%",
  menuAlign: "center",
  align: "center",
  menuType: "text",
  searchShow: false,
  excelBtn: true,
  printBtn: false,
  viewBtn: false,
  editBtn: false,
  addBtn: false,
  delBtn: false,
  searchMenuSpan: 6,
  menuWidth: 100,
  column: [
    {
      label: $t("upms.h5portaldomain.id"),
      prop: "id",
      sortable: true,
      span: 24,
      formatter: (row, value) => {
        // 将value去掉空格返回
        return value.replace(/\s*/g, "");
      },
      rules: [
        {
          required: true,
          message: $t("upms.h5portaldomain.id") + $t("commons.notNull"),
          trigger: "blur"
        },
        {
          validator: validateDomain,
          trigger: "blur"
        },
        {
          max: 200,
          message: $t("commons.lengthTips", { length: 200 })
        }
      ],
      labelTip: $t("upms.h5portaldomain.exampleDomain")
    },
    {
      label: $t("commons.type"),
      prop: "type",
      type: "select",
      formslot: true,
      filterable: false,
      clearable: false,
      value: "1",
      dicData: [
        {
          label: $t("upms.h5portaldomain.pcVersion"),
          value: "1"
        },
        {
          label: $t("upms.h5portaldomain.mobileVersion"),
          value: "2"
        }
      ],
      rules: [
        {
          required: true,
          message: $t("upms.h5portaldomain.type") + $t("commons.notNull"),
          trigger: "change"
        }
      ],
      sortable: true
    },
    // 租户ID后台自动维护
    // {
    //   label: '所属租户',
    //   prop: 'tenantId',
    //   sortable: true,
    //   rules: [
    //     {
    //       required: true,
    //       message: '请输入所属租户',
    //       trigger: 'blur'
    //     },
    //     {
    //       max: 32,
    //       message: '长度在不能超过32个字符'
    //     },
    //   ]
    // },
    {
      label: $t("upms.h5portaldomain.isDefault"),
      prop: "isDefault",
      sortable: true,
      type: "select",
      formslot: false,
      display: false,
      value: false,
      dicData: [
        {
          label: $t("commons.yes"),
          value: true
        },
        {
          label: $t("commons.no"),
          value: false
        }
      ]
    },
    {
      label: $t("upms.h5portaldomain.isAccessHttp"),
      prop: "isAccessHttp",
      type: "select",
      display: false,
      value: false,
      dicData: [
        {
          label: $t("commons.yes"),
          value: true
        },
        {
          label: $t("commons.no"),
          value: false
        }
      ]
    },
    {
      label: $t("upms.h5portaldomain.isAccessHttps"),
      prop: "isAccessHttps",
      type: "select",
      display: false,
      minWidth: 150,
      value: false,
      dicData: [
        {
          label: $t("commons.yes"),
          value: true
        },
        {
          label: $t("commons.no"),
          value: false
        }
      ]
    },
    {
      label: $t("upms.h5portaldomain.isAutoHttps"),
      prop: "isAutoHttps",
      type: "select",
      display: false,
      value: false,
      dicData: [
        {
          label: $t("commons.yes"),
          value: true
        },
        {
          label: $t("commons.no"),
          value: false
        }
      ]
    },
    {
      label: $t("commons.createTime"),
      prop: "createTime",
      sortable: true,
      formslot: false,
      display: false
    }
  ]
};
