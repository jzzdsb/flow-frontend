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

import { getCount } from "@/api/upms/tenant";
import { getCount as getCountUser } from "@/api/upms/user";
const validateName = (rule, value, callback) => {
  if ((window as any).openType === "edit") {
    callback();
  } else {
    getCount({
      tenantId: (window as any).tenantId,
      name: value
    }).then(response => {
      const data = response.data;
      if (data > 0) {
        callback(new Error($t("upms.tenantapply.mallNameExists")));
      } else {
        callback();
      }
    });
  }
};
const validateUserName = (rule, value, callback) => {
  if ((window as any).openType === "edit") {
    callback();
  } else {
    getCountUser({
      username: value
    }).then(response => {
      const data = response.data;
      if (data > 0) {
        callback(new Error($t("upms.tenant.accountExists")));
      } else {
        callback();
      }
    });
  }
};
const validatePhone = (rule, value, callback) => {
  if ((window as any).openType === "edit") {
    callback();
  } else {
    getCountUser({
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
  border: true,
  indexLabel: $t("commons.indexLabel"),
  stripe: true,
  menuAlign: "center",
  align: "center",
  menuType: "text",
  searchShow: false,
  excelBtn: true,
  printBtn: false,
  editBtn: false,
  viewBtn: true,
  searchMenuSpan: 6,
  labelWidth: 130,
  searchGutter: 30,
  searchLabelPosition: "left",
  column: [
    {
      label: $t("upms.tenantapply.id"),
      prop: "id",
      sortable: true,
      search: true,
      editDisplay: false,
      viewDisplay: false,
      rules: [
        {
          max: 64,
          message: $t("commons.lengthTips", { length: 64 })
        }
      ]
      // props: {
      //   label: "name",
      //   value: "id"
      // },
      // dicUrl: "/upms/tenant/list"
    },

    {
      label: $t("upms.tenantapply.name"),
      prop: "name",
      search: true,
      sortable: true,
      rules: [
        {
          required: true,
          message: $t("upms.tenantapply.name") + $t("commons.notNull"),
          trigger: "blur"
        },
        {
          max: 64,
          message: $t("commons.lengthTips", { length: 64 })
        }
      ]
    },
    {
      label: $t("upms.tenantapply.companyName"),
      prop: "companyName",
      search: true,
      searchLabelWidth: 150,
      labelTip: "请如实填写企业信息，否则审核不通过",
      rules: [
        {
          required: true,
          message: $t("upms.tenantapply.companyName") + $t("commons.notNull"),
          trigger: "blur"
        },
        {
          max: 100,
          message: $t("commons.lengthTips", { length: 100 })
        }
      ]
    },
    {
      label: $t("upms.tenantapply.userUsername"),
      prop: "userUsername",
      search: true,
      sortable: true,
      searchLabelWidth: 130,
      placeholder: $t("commons.recommendPhone"),
      rules: [
        {
          required: true,
          message: $t("upms.tenantapply.userUsername") + $t("commons.notNull"),
          trigger: "blur"
        },
        {
          max: 64,
          message: $t("commons.lengthTips", { length: 64 })
        }
      ]
    },
    {
      label: $t("upms.tenantapply.userPassword"),
      prop: "userPassword",
      sortable: true,
      rules: [
        {
          required: true,
          message: $t("upms.tenantapply.userPassword") + $t("commons.notNull"),
          trigger: "blur"
        },
        {
          max: 255,
          message: $t("commons.lengthTips", { length: 255 })
        }
      ]
    },
    {
      label: $t("upms.tenantapply.userPhone"),
      prop: "userPhone",
      search: true,
      sortable: true,
      rules: [
        {
          required: true,
          message: $t("upms.tenantapply.userPhone") + $t("commons.notNull"),
          trigger: "blur"
        },
        {
          max: 15,
          message: $t("commons.lengthTips", { length: 15 })
        }
      ]
    },
    {
      label: $t("upms.tenantapply.companyCode"),
      prop: "companyCode",
      rules: [
        {
          required: true,
          message: $t("upms.tenantapply.companyCode") + $t("commons.notNull"),
          trigger: "blur"
        },
        {
          max: 100,
          message: $t("commons.lengthTips", { length: 100 })
        }
      ]
    },

    {
      label: $t("upms.tenantapply.companyLicense"),
      prop: "companyLicense",
      type: "upload",
      dataType: "string",
      action: "/upms/file/upload/out?fileType=image&dir=tenantapply/",
      limit: 1,
      listType: "picture-card",
      propsHttp: {
        url: "link"
      },
      width: 120,
      rules: [
        {
          required: true,
          message:
            $t("upms.tenantapply.companyLicense") + $t("commons.notNull"),
          trigger: "blur"
        },
        {
          max: 500,
          message: $t("commons.lengthTips", { length: 500 })
        }
      ]
    },

    {
      label: $t("commons.createTime"),
      prop: "createTime",
      width: 110,
      editDisplay: false,
      sortable: true
    },
    {
      label: $t("upms.tenantapply.status"),
      prop: "status",
      type: "select",
      sortable: true,
      search: true,
      dicData: [
        {
          label: $t("upms.tenantapply.underReview"),
          value: "0"
        },
        {
          label: $t("upms.tenantapply.reviewPassed"),
          value: "1"
        },
        {
          label: $t("upms.tenantapply.reviewFailed"),
          value: "2"
        }
      ]
    },
    {
      label: $t("upms.tenantapply.applyDetail"),
      prop: "applyDetail",
      rules: [
        {
          max: 500,
          message: $t("commons.lengthTips", { length: 500 })
        }
      ]
    }
  ]
};

export const formOption = {
  dialogDrag: true,
  border: true,
  indexLabel: $t("commons.indexLabel"),
  stripe: true,
  menuAlign: "center",
  align: "center",
  menuType: "text",
  searchShow: false,
  viewBtn: true,
  searchMenuSpan: 6,
  labelWidth: 120,
  group: [
    {
      label: $t("commons.baseInfo"),
      prop: "baseInfo",
      icon: "el-icon-s-order",
      column: [
        {
          label: $t("upms.tenantapply.mallName"),
          prop: "name",
          sortable: true,
          row: true,
          rules: [
            {
              required: true,
              message: $t("upms.tenantapply.enterMallName"),
              trigger: "blur"
            },
            {
              max: 64,
              message: $t("upms.configsms.maxLength64")
            },
            {
              validator: validateName,
              trigger: "blur"
            }
          ]
        },
        {
          label: $t("upms.tenant.adminAccount"),
          prop: "userUsername",
          sortable: true,
          placeholder: $t("commons.recommendPhone"),
          rules: [
            {
              required: true,
              message: $t("upms.tenantapply.enterAdminUsername"),
              trigger: "blur"
            },
            {
              max: 64,
              message: $t("upms.configsms.maxLength64")
            },
            {
              validator: validateUserName,
              trigger: "blur"
            }
          ]
        },
        {
          label: $t("upms.tenant.adminPassword"),
          prop: "userPassword",
          sortable: true,
          rules: [
            {
              required: true,
              message: $t("upms.tenantapply.enterAdminPassword"),
              trigger: "blur"
            },
            {
              max: 255,
              message: $t("upms.tenantapply.maxLength255")
            },
            {
              validator: (rule, value, callback) => {
                //不少于6位只能数字或者字母的密码
                const REGEXP_PWD =
                  /^[\w!@#$%^&*()_+~`|{}[\]:";'<>?,./\\-]{6,}$/;
                if (value === "") {
                  callback(new Error($t("login.passwordReg")));
                } else if (!REGEXP_PWD.test(value)) {
                  callback(new Error($t("login.passwordRuleReg6")));
                } else {
                  callback();
                }
              },
              trigger: "blur"
            }
          ]
        },
        {
          label: $t("upms.tenant.adminPhoneNumber"),
          prop: "userPhone",
          sortable: true,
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
          ]
        },
        {
          label: $t("upms.tenantapply.captcha"),
          prop: "smsCode",
          rules: [
            {
              required: true,
              message: $t("upms.tenantapply.enterCaptcha"),
              trigger: "blur"
            }
          ]
        }
      ]
    },
    {
      label: $t("upms.tenantapply.companyInfo"),
      prop: "baseInfo2",
      icon: "el-icon-s-order",
      column: [
        {
          label: $t("upms.tenantapply.companyName"),
          prop: "companyName",
          sortable: true,
          rules: [
            {
              required: true,
              message: $t("upms.tenantapply.enterCompanyName"),
              trigger: "blur"
            },
            {
              max: 100,
              message: $t("upms.tenantapply.maxLength100")
            }
          ]
        },
        {
          label: $t("upms.tenantapply.companyCreditCode"),
          prop: "companyCode",
          sortable: true,
          rules: [
            {
              required: true,
              message: $t("upms.tenantapply.enterCompanyCreditCode"),
              trigger: "blur"
            },
            {
              max: 100,
              message: $t("upms.tenantapply.maxLength100")
            },
            {
              validator: (rule, value, callback) => {
                //18位只能数字或者字母
                const REGEXP_PWD =
                  /^[\w!@#$%^&*()_+~`|{}[\]:";'<>?,./\\-]{18,18}$/;
                if (value === "") {
                  callback(
                    new Error($t("upms.tenantapply.enterCompanyCreditCode"))
                  );
                } else if (!REGEXP_PWD.test(value)) {
                  callback(new Error($t("upms.tenantapply.maxLength18")));
                } else {
                  callback();
                }
              },
              trigger: "blur"
            }
          ]
        },
        {
          label: $t("upms.tenantapply.companyLicence"),
          prop: "companyLicense",
          sortable: true,
          rules: [
            {
              required: true,
              message: $t("upms.tenantapply.uploadCompanyLicence"),
              trigger: "blur"
            },
            {
              max: 500,
              message: $t("upms.tenantapply.maxLength500")
            }
          ]
        }
      ]
    }
  ]
};
// 新增编辑
export const formOption2 = {
  detail: true,
  submitBtn: false,
  emptyBtn: false,
  dialogDrag: true,
  border: true,
  indexLabel: $t("commons.indexLabel"),
  stripe: true,
  menuAlign: "center",
  align: "center",
  menuType: "text",
  searchShow: false,
  viewBtn: true,
  searchMenuSpan: 6,
  labelWidth: 120,
  group: [
    {
      label: $t("commons.baseInfo"),
      prop: "baseInfo",
      icon: "el-icon-s-order",
      column: [
        {
          label: $t("upms.tenantapply.applicationId"),
          prop: "id"
        },
        {
          label: $t("upms.tenantapply.mallName"),
          prop: "name",
          sortable: true,
          rules: [
            {
              required: true,
              message: $t("upms.tenantapply.enterMallName"),
              trigger: "blur"
            },
            {
              max: 64,
              message: $t("upms.configsms.maxLength64")
            }
          ]
        },
        {
          label: $t("upms.tenantapply.adminUsername"),
          prop: "userUsername",
          sortable: true,
          rules: [
            {
              required: true,
              message: $t("upms.tenantapply.enterTenantAdminUsername"),
              trigger: "blur"
            },
            {
              max: 64,
              message: $t("upms.configsms.maxLength64")
            }
          ]
        },
        {
          label: $t("upms.tenant.adminPassword"),
          prop: "userPassword",
          sortable: true,
          rules: [
            {
              required: true,
              message: $t("upms.tenantapply.enterTenantAdminPassword"),
              trigger: "blur"
            },
            {
              max: 255,
              message: $t("upms.tenantapply.maxLength255")
            },

            {
              validator: (rule, value, callback) => {
                //不少于6位只能数字或者字母的密码
                const REGEXP_PWD =
                  /^[\w!@#$%^&*()_+~`|{}[\]:";'<>?,./\\-]{6,}$/;
                if (value === "") {
                  callback(new Error($t("login.passwordReg")));
                } else if (!REGEXP_PWD.test(value)) {
                  callback(new Error($t("login.passwordRuleReg6")));
                } else {
                  callback();
                }
              },
              trigger: "blur"
            }
          ]
        },
        {
          label: $t("upms.tenant.adminPhoneNumber"),
          prop: "userPhone",
          sortable: true,
          rules: [
            {
              required: true,
              message: $t("upms.tenantapply.enterTenantAdminPhone"),
              trigger: "blur"
            },
            {
              max: 15,
              message: $t("upms.tenantapply.maxLength15")
            }
          ]
        }
      ]
    },
    {
      label: $t("upms.tenantapply.companyInfo"),
      prop: "baseInfo2",
      icon: "el-icon-s-order",
      column: [
        {
          label: $t("upms.tenantapply.companyName"),
          prop: "companyName",
          sortable: true,
          rules: [
            {
              required: true,
              message: $t("upms.tenantapply.enterCompanyName"),
              trigger: "blur"
            },
            {
              max: 100,
              message: $t("upms.tenantapply.maxLength100")
            }
          ]
        },
        {
          label: $t("upms.tenantapply.companyCreditCode"),
          prop: "companyCode",
          sortable: true,
          rules: [
            {
              required: true,
              message: $t("upms.tenantapply.enterCompanyCreditCode"),
              trigger: "blur"
            },
            {
              max: 100,
              message: $t("upms.tenantapply.maxLength100")
            }
          ]
        },
        {
          label: $t("upms.tenantapply.companyLicence"),
          prop: "companyLicense",
          sortable: true,
          rules: [
            {
              max: 500,
              message: $t("upms.tenantapply.maxLength500")
            }
          ]
        }
      ]
    },
    {
      label: $t("upms.tenantapply.reviewInformation"),
      prop: "baseInfo",
      icon: "el-icon-s-order",
      column: [
        {
          label: $t("upms.tenantapply.reviewStatus"),
          prop: "status",
          type: "select",
          dicData: [
            {
              label: $t("upms.tenantapply.underReview"),
              value: "0"
            },
            {
              label: $t("upms.tenantapply.reviewPassed"),
              value: "1"
            },
            {
              label: $t("upms.tenantapply.reviewFailed"),
              value: "2"
            }
          ]
        },
        {
          label: $t("upms.tenantapply.reviewDetailsExplanation"),
          prop: "applyDetail",
          sortable: true,
          rules: [
            {
              max: 500,
              message: $t("upms.tenantapply.maxLength500")
            }
          ]
        }
      ]
    }
  ]
};
