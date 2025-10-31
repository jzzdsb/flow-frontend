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
import { getCount } from "@/api/upms/user";
import { getPage } from "@/api/upms/tenant";

const { VITE_GZ_LOGIN } = import.meta.env;

const validateUserName = (rule, value, callback) => {
  if ((window as any).openType === "edit") {
    callback();
  } else {
    getCount({
      username: value
    }).then(response => {
      const data = response.data;
      if (data.total > 0) {
        callback(new Error($t("upms.tenant.accountExists")));
      } else {
        callback();
      }
    });
  }
};
// 验证
const validateCode = (rule, value, callback) => {
  if ((window as any).openType === "edit") {
    callback();
  } else {
    getPage({
      code: value
    }).then(response => {
      const data = response.data;
      if (data && data.total > 0) {
        callback(new Error($t("upms.tenant.codeExists")));
      } else {
        callback();
      }
    });
  }
};

const validatePhone = (rule, value, callback) => {
  if ((window as any).openType != "add") {
    callback();
  } else {
    getCount({
      phone: value
    }).then(response => {
      const data = response.data;
      if (data > 0) {
        callback(new Error($t("upms.tenant.phoneNumberExists")));
      } else {
        callback();
      }
    });
  }
};

export const tableOption = {
  dialogDrag: true,
  align: "center",
  border: true,
  stripe: true,
  viewBtn: true,
  defaultExpandAll: true,
  searchShow: false,
  searchMenuSpan: 6,
  labelWidth: 135,
  searchGutter: 30,
  searchLabelPosition: "left",
  labelPosition: "left",
  column: [
    {
      label: $t("upms.tenant.name"),
      prop: "name",
      width: 200,
      rules: [
        {
          required: true,
          message: $t("upms.tenant.name") + $t("commons.notNull"),
          trigger: "blur"
        }
      ],
      display: false
    },
    {
      label: $t("upms.tenant.id"),
      prop: "id",
      search: true,
      width: 120,
      display: false
    },
    {
      label: $t("upms.tenant.code"),
      prop: "code",
      search: true,
      sortable: true,
      display: false,
      rules: [
        {
          required: true,
          message: $t("upms.tenant.code") + $t("commons.notNull"),
          trigger: "blur"
        },
        {
          validator: validateCode,
          trigger: "blur"
        }
      ]
      // labelTip: $t("upms.tenant.useNumbersForCoding")
    },

    {
      label: $t("upms.tenant.logo"),
      type: "upload",
      prop: "logo",
      dataType: "string",
      action: "/upms/file/upload/out?fileType=image&dir=tenantapply/",
      limit: 1,
      listType: "picture-card",
      propsHttp: {
        url: "link"
      },
      display: false
    },
    {
      label: $t("upms.tenant.sort"),
      type: "number",
      prop: "sort",
      sortable: true,
      rules: [
        {
          required: true,
          message: $t("upms.tenant.sort") + $t("commons.notNull"),
          trigger: "blur"
        }
      ],
      display: false
    },
    {
      label: $t("upms.tenant.status"),
      prop: "status",
      type: "radio",
      search: true,
      sortable: true,
      slot: true,
      value: "0",
      display: false,
      dicData: [
        {
          label: $t("upms.tenant.normal"),
          value: "0"
        },
        {
          label: $t("upms.tenant.frozen"),
          value: "9"
        }
      ],
      rules: [
        {
          required: true,
          message: $t("upms.tenant.status") + $t("commons.notNull"),
          trigger: "blur"
        }
      ],
      labelTip: $t("upms.tenant.allUsersWillNotBeAbleToLogin")
    },
    {
      label: $t("upms.tenant.expireTime"),
      prop: "expireTime",
      type: "datetime",
      sortable: true,
      width: 240,
      format: "YYYY-MM-DD 00:00:00",
      valueFormat: "YYYY-MM-DD 00:00:00",
      display: false,
      slot: true,
      rules: [
        {
          required: true,
          message: $t("upms.tenant.expireTime") + $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.tenant.packageId"),
      prop: "packageId",
      type: "select",
      sortable: true,
      search: true,
      display: false,
      rules: [
        {
          required: true,
          message: $t("upms.tenant.packageId") + $t("commons.notNull"),
          trigger: "blur"
        },
        {
          max: 64,
          message: $t("commons.lengthTips", { length: 64 })
        }
      ],
      props: {
        label: "name",
        value: "id"
      },
      dicUrl: "/upms/tenantpackage/list"
    }
  ],
  group: [
    {
      label: $t("commons.baseInfo"),
      prop: "baseInfo",
      icon: "el-icon-s-order",
      column: [
        {
          label: $t("upms.tenant.tenantName"),
          prop: "name",
          width: 200,
          rules: [
            {
              required: true,
              message: $t("commons.notNull"),
              trigger: "blur"
            }
          ]
        },
        {
          label: $t("upms.tenant.tenantID"),
          prop: "id",
          editDisplay: false,
          addDisplay: false
        },
        {
          label: $t("upms.tenant.coding"),
          hide: true,
          prop: "code",
          editDisabled: true,
          rules: [
            {
              required: true,
              message: $t("upms.tenant.codingRequired"),
              trigger: "blur"
            },
            {
              validator: validateCode,
              trigger: "blur"
            }
          ],
          labelTip: $t("upms.tenant.useNumbersForCoding")
        },

        {
          label: $t("commons.status"),
          prop: "status",
          type: "radio",
          search: true,
          sortable: true,
          slot: true,
          value: "0",
          editDisabled: true,
          editDisplay: false,
          dicData: [
            {
              label: $t("upms.tenant.normal"),
              value: "0"
            },
            {
              label: $t("upms.tenant.frozen"),
              value: "9"
            }
          ],
          rules: [
            {
              required: true,
              message: $t("upms.tenant.statusRequired"),
              trigger: "blur"
            }
          ],
          labelTip: $t("upms.tenant.allUsersWillNotBeAbleToLogin")
        },
        {
          label: $t("upms.tenant.expirationTime"),
          prop: "expireTime",
          type: "datetime",
          width: 220,
          format: "YYYY-MM-DD 00:00:00",
          valueFormat: "YYYY-MM-DD 00:00:00",
          addDisplay: false,
          editDisplay: false,
          slot: true,
          rules: [
            {
              required: true,
              message: $t("upms.tenant.expirationTimeRequired"),
              trigger: "blur"
            }
          ]
        },

        {
          label: $t("upms.tenant.phone"),
          hide: true,
          prop: "phone",
          rules: [
            {
              required: true,
              min: 11,
              max: 11,
              message: $t("upms.tenant.phoneLength"),
              trigger: "blur"
            }
          ]
        },
        {
          label: $t("mall.grouponinfo.sort"),
          hide: true,
          type: "number",
          prop: "sort",
          rules: [
            {
              required: true,
              message: $t("upms.tenant.sortingRequired"),
              trigger: "blur"
            }
          ]
        },
        {
          label: $t("upms.tenant.tenantPackage"),
          prop: "packageId",
          type: "select",
          editDisplay: false,
          slot: true,
          row: true,
          span: 24,
          props: {
            label: "name",
            value: "id"
          },
          dicUrl: "/upms/tenantpackage/list"
        },
        {
          label: "Logo",
          type: "upload",
          prop: "logo",
          dataType: "string",
          action: "/upms/file/upload/out?fileType=image&dir=tenantapply/",
          limit: 1,
          listType: "picture-card",
          propsHttp: {
            url: "link"
          }
        },
        {
          label: $t("upms.tenant.officialWebsite"),
          prop: "homeUrl",
          hide: true
        },
        {
          label: $t("upms.tenant.fax"),
          hide: true,
          prop: "fax"
        },
        {
          label: $t("upms.tenant.email"),
          hide: true,
          prop: "email"
        },
        {
          label: $t("upms.tenant.address"),
          hide: true,
          prop: "address"
        },
        {
          label: $t("commons.createTime"),
          prop: "createTime",
          editDisplay: false,
          addDisplay: false
        },
        {
          label: $t("upms.tenant.updateTime"),
          prop: "updateTime",
          hide: true,
          editDisplay: false,
          addDisplay: false
        },
        {
          label: $t("upms.tenant.remark"),
          hide: true,
          prop: "remarks"
        },

        {
          label: $t("upms.tenantapply.companyName"),
          prop: "companyName",
          rules: [
            {
              max: 100,
              message: $t("commons.lengthTips", { length: 200 })
            }
          ]
        },
        {
          label: $t("upms.tenantapply.companyCode"),
          prop: "companyCode",
          rules: [
            {
              max: 100,
              message: $t("commons.lengthTips", { length: 100 })
            }
          ]
        },
        {
          label: $t("upms.tenantapply.companyLicense"),
          prop: "companyLicense",
          width: 120,
          rules: [
            {
              max: 500,
              message: $t("commons.lengthTips", { length: 500 })
            }
          ]
        }
      ]
    },
    {
      label: $t("upms.tenant.adminInfo"),
      prop: "baseInfo",
      icon: "el-icon-s-order",
      column: [
        {
          label: $t("upms.tenant.adminAccount"),
          prop: "username",
          span: 11,
          labelWidth: 160,
          hide: true,
          editDisplay: false,
          viewDisplay: false,
          rules: [
            {
              required: true,
              message: $t("upms.tenant.adminAccount"),
              trigger: "blur"
            },
            {
              validator: validateUserName,
              trigger: "blur"
            }
          ],
          labelTip: $t("upms.tenant.newTenantAdminLoginAccount")
        },
        {
          label: $t("upms.tenant.adminPassword"),
          prop: "password",
          offset: 1,
          span: 12,
          hide: true,
          labelWidth: 160,
          editDisplay: false,
          viewDisplay: false,
          rules: [
            {
              required: true,
              min: 6,
              max: 20,
              message: $t("upms.tenant.adminPasswordLength"),
              trigger: "blur"
            }
          ],
          labelTip: $t("upms.tenant.newTenantAdminLoginPassword")
        },
        {
          label: $t("upms.tenant.adminPhoneNumber"),
          prop: "userPhone",
          span: 11,
          labelWidth: 160,
          hide: true,
          editDisplay: false,
          rules: [
            {
              required: true,
              message: $t("upms.tenant.adminPhoneNumberInput"),
              trigger: "blur"
            },
            {
              min: 11,
              max: 11,
              message: $t("upms.tenant.phoneLength"),
              trigger: "blur"
            },
            {
              validator: validatePhone,
              trigger: "blur"
            }
          ],
          labelTip: $t("upms.tenant.newTenantAdminPhoneNumber")
        }
      ]
    }
  ]
};
// 系统管理 - 基础信息管理使用
export const tableOption2 = {
  dialogDrag: true,
  headerAlign: "center",
  align: "center",
  border: true,
  viewBtn: true,
  defaultExpandAll: true,
  searchMenuSpan: 6,
  labelWidth: 140,
  labelPosition: "left",
  column: [
    {
      label: $t("upms.tenant.sysName"),
      value: VITE_GZ_LOGIN == 1 ? "信息化" : "CRM系统",
      width: 200,
      span: 11,
      rules: [
        {
          required: true,
          message: $t("upms.tenant.nameRequired"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.tenant.coding"),
      span: 11,
      offset: 1,
      prop: "code",
      disabled: true
    },
    {
      label: "Logo",
      type: "upload",
      prop: "logo",
      dataType: "string",
      action: "/upms/file/upload/out?fileType=image&dir=tenantapply/",
      limit: 1,
      listType: "picture-card",
      propsHttp: {
        url: "link"
      }
    },
    {
      label: $t("upms.tenant.officialWebsite"),
      span: 11,
      offset: 1,
      prop: "homeUrl"
    },

    {
      label: $t("upms.tenant.phone"),
      span: 11,
      prop: "phone"
    },
    {
      label: $t("upms.tenant.email"),
      span: 11,
      offset: 1,
      prop: "email"
    },
    {
      label: $t("upms.tenant.address"),
      span: 11,
      prop: "address"
    },
    {
      label: $t("upms.tenant.remark"),
      span: 11,
      offset: 1,
      hide: true,
      prop: "remarks"
    },
    {
      label: $t("upms.tenant.tenantPackage"),
      span: 11,
      prop: "packageId",
      type: "select",
      disabled: true,
      display: true,
      props: {
        label: "name",
        value: "id"
      },
      dicUrl: "/upms/tenantpackage/list"
    },
    {
      label: $t("upms.tenant.expirationTime"),
      span: 11,
      offset: 1,
      prop: "expireTime",
      disabled: true,
      display: true
    },
    {
      label: $t("upms.tenantapply.companyName"),
      prop: "companyName",
      disabled: true,
      display: true,
      span: 11
    },
    {
      label: $t("upms.tenantapply.companyCode"),
      prop: "companyCode",
      disabled: true,
      display: true,
      span: 11,
      offset: 1
    },
    {
      label: $t("upms.tenantapply.companyLicense"),
      prop: "companyLicense",
      display: true,
      span: 11
    }
  ]
};

export const tableOption3 = {
  dialogDrag: true,
  headerAlign: "center",
  align: "center",
  border: true,
  grid: true,
  viewBtn: true,
  defaultExpandAll: true,
  labelWidth: 80,
  searchMenuSpan: 6,
  column: [
    {
      label: $t("upms.tenant.name"),
      prop: "name",
      width: 200,
      rules: [
        {
          required: true,
          message: $t("upms.tenant.nameRequired"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.tenant.phone"),
      prop: "phone"
    },
    {
      label: $t("upms.tenant.officialWebsite"),
      prop: "homeUrl"
    }
  ]
};
