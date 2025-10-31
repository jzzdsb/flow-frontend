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

const validateUserName = (rule, value, callback) => {
  if ((window as any).openType != "add") {
    callback();
  } else {
    // const regex = /^[a-zA-Z0-9]+$/;
    const regex = /^(?=[^!@&._]*[!@&._]?[^!@&._]*$)[a-zA-Z0-9!@&._]+$/;
    // 限制用户名只能字母和数字
    if (!regex.test(value)) {
      callback(
        new Error("用户名只能包含字母、数字及!@&._字符，特殊字符只能出现一次")
      );
    } else {
      getCount({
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
  }
};

const validateEmail = (rule, value, callback) => {
  if (window.openType == "view") {
    callback();
  } else {
    if (window.openType == "edit" && window.validForm.email == value) {
      callback();
    } else {
      if (value) {
        getCount({
          email: value
        }).then(response => {
          const data = response.data;
          if (data > 0) {
            callback(new Error($t("upms.user.emailAlreadyExists")));
          } else {
            callback();
          }
        });
      }
    }
  }
};

const validatePhone = (rule, value, callback) => {
  if (window.openType == "view") {
    callback();
  } else {
    // if (window.openType == "edit" && window.validForm.phone == value) {
    //   callback();
    // } else {
    // getCount({
    //   phone: value
    // }).then(response => {
    //   const data = response.data;
    //   if (data > 0) {
    //     callback(new Error($t("upms.tenant.phoneNumberExists")));
    //   } else {
    //     callback();
    //   }
    // });
    // }
    callback();
  }
};

export const tableOption = {
  dialogDrag: true,
  index: false,
  indexLabel: $t("commons.indexLabel"),
  indexWidth: 80,
  stripe: true,
  border: true,
  menuAlign: "center",
  align: "center",
  viewBtn: false,
  excelBtn: true,
  printBtn: false,
  searchShow: false,
  searchMenuSpan: 24,
  searchMenuPosition: "right",
  labelWidth: 110,
  searchGutter: 50,
  labelPosition: "left",
  searchLabelWidth: 90,
  searchLabelPosition: "left",
  tooltipOptions: {
    placement: "right",
    popperClass: "popperClass-class-one"
  },
  column: [
    {
      label: "ID",
      prop: "id",
      span: 24,
      hide: true,
      editDisplay: false,
      addDisplay: false
    },
    {
      label: $t("upms.user.username"),
      prop: "username",
      editDisabled: true,
      search: true,
      span: 24,
      maxlength: 20,
      minlength: 2,
      rules: [
        {
          required: true,
          message: $t("upms.user.username") + $t("commons.notNull")
        },
        {
          min: 3,
          max: 20,
          message: "用户名长度 在 2 到 20 个字符之间",
          trigger: "blur"
        },
        {
          validator: validateUserName,
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.user.password"),
      prop: "password",
      type: "password",
      value: "",
      hide: true,
      viewDisplay: false,
      editDisplay: false,
      span: 24,
      rules: [
        {
          required: true,
          message: $t("upms.user.password") + $t("commons.notNull"),
          trigger: "password"
        },
        {
          required: true,
          min: 6,
          max: 20,
          message: $t("login.passwordRuleReg6"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.user.nickName"),
      prop: "nickName",
      search: true,
      span: 12,
      maxlength: 100,
      minlength: 2,
      width: 100,
      rules: [
        {
          required: true,
          message: $t("upms.user.nickName") + $t("commons.notNull")
        },
        {
          min: 2,
          max: 100,
          message: $t("commons.lengthTips", { length: 100 }),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.user.organId"),
      prop: "organId",
      span: 12,
      sortable: true,
      rules: [
        {
          required: true,
          message: $t("upms.user.organId") + $t("commons.notNull"),
          trigger: "change"
        }
      ],
      type: "tree",
      checkStrictly: true,
      filterable: true,
      search: true,
      props: {
        label: "name",
        value: "id"
      },
      defaultExpandAll: true,
      width: 300,
      dicUrl: "/upms/organ/tree"
    },
    {
      label: $t("upms.user.roleIds"),
      prop: "roleIds",
      overHidden: true,
      dataType: "array",
      span: 24,
      type: "checkbox",
      rules: [
        {
          required: true,
          message: $t("upms.user.roleIds") + $t("commons.notNull"),
          trigger: "blur"
        }
      ],
      props: {
        label: "roleName",
        value: "id"
      },
      dicUrl: "/upms/role/list"
    },
    {
      label: $t("upms.user.sysUserApps"),
      prop: "sysUserApps",
      overHidden: true,
      dataType: "array",
      span: 24,
      type: "checkbox",
      rules: [
        {
          required: false,
          message: $t("upms.user.sysUserApps") + $t("commons.notNull"),
          trigger: "blur"
        }
      ],
      props: {
        label: "name",
        value: "id"
      },
      dicUrl: "/passport/appinfomanage/list",
      control: (val: string[]) => {
        // 绩效考核与分配管理系统的id
        if (val.includes("1925777155353030657")) {
          return {
            departmentId: {
              display: true
            }
          };
        }
        return {
          departmentId: {
            display: false
          }
        };
      }
    },
    {
      label: $t("upms.user.type"),
      prop: "type",
      type: "radio",
      sortable: true,
      labelWidth: 130,
      search: true,
      minWidth: 110,
      span: 24,
      editDisabled: true,
      rules: [
        {
          required: true,
          message: $t("upms.user.type") + $t("commons.notNull"),
          trigger: "blur"
        }
      ],
      dicData: [
        {
          label: $t("upms.user.platformAdmin"),
          value: "1"
        },
        {
          label: $t("upms.user.ordinaryUsers"),
          value: "2"
        }
        // {
        //   label: $t("upms.user.supplierUser"),
        //   value: "3"
        // }
      ],

      control: val => {
        if (val == "2") {
          return {
            shopId: {
              display: true
            },
            isKefu: {
              display: true
            },
            supplierId: {
              display: false
            }
          };
        } else if (val == "4") {
          return {
            enterpriseId: {
              display: true
            }
          };
        } else {
          if (val == "3") {
            return {
              supplierId: {
                display: true
              },
              isKefu: {
                display: false
              },
              shopId: {
                display: false
              }
            };
          } else {
            return {
              isKefu: {
                display: true
              },
              supplierId: {
                display: false
              }
            };
          }
          return {
            shopId: {
              display: false
            }
          };
        }
      }
    },
    {
      label: $t("upms.user.lockFlag"),
      prop: "lockFlag",
      type: "radio",
      minWidth: 110,
      slot: true,
      labelWidth: 120,
      sortable: true,
      rules: [
        {
          required: true,
          message: $t("upms.user.lockFlag") + $t("commons.notNull"),
          trigger: "blur"
        }
      ],
      dicData: [
        {
          label: $t("commons.yes"),
          value: "0"
        },
        {
          label: $t("commons.no"),
          value: "9"
        }
      ]
    },
    // {
    //   label: $t("upms.user.isKefu"),
    //   prop: "isKefu",
    //   type: "radio",
    //   searchLabelWidth: 150,
    //   labelWidth: 180,
    //   hide: true,
    //   search: true,
    //   value: "0",
    //   labelTip: $t("upms.user.isKefuTip"),
    //   rules: [
    //     {
    //       required: true,
    //       message: $t("upms.user.isKefu") + $t("commons.notNull"),
    //       trigger: "blur"
    //     }
    //   ],
    //   dicData: [
    //     {
    //       label: $t("commons.close"),
    //       value: "0"
    //     },
    //     {
    //       label: $t("commons.open"),
    //       value: "1"
    //     }
    //   ]
    // },
    // {
    //   label: $t("upms.user.shopId"),
    //   prop: "shopId",
    //   overHidden: true,
    //   type: "select",
    //   filterable: true,
    //   search: true,
    //   rules: [
    //     {
    //       required: true,
    //       message: $t("upms.user.shopId") + $t("commons.notNull"),
    //       trigger: "blur"
    //     }
    //   ],
    //   props: {
    //     label: "name",
    //     value: "id"
    //   },
    //   dicUrl: "",
    //   display: false
    // },
    // {
    //   label: $t("upms.user.supplierId"),
    //   prop: "supplierId",
    //   overHidden: true,
    //   type: "select",
    //   filterable: true,
    //   searchLabelWidth: 100,
    //   search: true,
    //   rules: [
    //     {
    //       required: true,
    //       message: $t("upms.user.supplierId") + $t("commons.notNull"),
    //       trigger: "blur"
    //     }
    //   ],
    //   props: {
    //     label: "name",
    //     value: "id"
    //   },
    //   dicUrl: "",
    //   display: false
    // },
    {
      width: 150,
      label: $t("commons.createTime"),
      prop: "createTime",
      type: "datetime",
      format: "YYYY-MM-DD HH:mm",
      valueFormat: "YYYY-MM-DD HH:mm:ss",
      addDisplay: false,
      editDisplay: false,
      span: 24
    },
    {
      label: $t("upms.user.phone"),
      prop: "phone",
      span: 12,
      width: 100,
      rules: [
        {
          required: false,
          message: $t("upms.user.phone") + $t("commons.notNull")
        },
        {
          min: 11,
          max: 11,
          message: $t("commons.lengthTips", { length: 11 }),
          trigger: "blur"
        },
        {
          validator: validatePhone,
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.user.email"),
      prop: "email",
      width: 100
      // rules: [
      //   {
      //    required: true,
      //    message:  $t("commons.notNull")
      //    },
      //   {
      //     validator: validateEmail,
      //     trigger: "blur"
      //   }
      // ]
    },

    {
      label: $t("upms.user.avatar"),
      prop: "avatar",
      width: 130,
      slot: true,
      listType: "picture-img",
      type: "upload",
      loadText: "附件上传中，请稍等",
      accept: "image/png, image/jpeg",
      propsHttp: {
        url: "link"
      }
    }
  ]
};

export const tableOption2 = {
  dialogDrag: true,
  border: true,
  index: true,
  indexLabel: $t("commons.indexLabel"),
  stripe: true,
  menuAlign: "center",
  align: "center",
  viewBtn: true,
  excelBtn: true,
  printBtn: false,
  searchShow: false,
  searchMenuSpan: 6,
  labelWidth: 110,
  searchGutter: 50,
  searchLabelPosition: "right",
  column: [
    {
      label: "ID",
      prop: "id",
      span: 24,
      hide: true,
      editDisabled: true,
      addDisplay: false
    },
    {
      label: $t("upms.user.account"),
      prop: "username",
      editDisabled: true,
      search: true,
      span: 24,
      rules: [
        {
          required: true,
          message: $t("pay.payconfig.enterAccount")
        },
        {
          min: 3,
          max: 20,
          message: $t("upms.role.roleNameLength"),
          trigger: "blur"
        },
        {
          validator: validateUserName,
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.user.password"),
      prop: "password",
      type: "password",
      value: "",
      hide: true,
      viewDisplay: false,
      editDisplay: false,
      span: 24,
      rules: [
        {
          required: true,
          min: 6,
          max: 20,
          message: $t("login.passwordRuleReg6"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.user.allowLogin"),
      prop: "lockFlag",
      type: "radio",
      labelWidth: 120,
      slot: true,
      sortable: true,
      rules: [
        {
          required: true,
          message: $t("upms.user.selectStatus"),
          trigger: "blur"
        }
      ],
      dicData: [
        {
          label: $t("commons.yes"),
          value: "0"
        },
        {
          label: $t("commons.no"),
          value: "9"
        }
      ]
    },
    {
      width: 150,
      label: $t("commons.createTime"),
      prop: "createTime",
      type: "datetime",
      format: "YYYY-MM-DD HH:mm",
      valueFormat: "YYYY-MM-DD HH:mm:ss",
      editDisabled: true,
      addDisplay: false,
      span: 24
    },
    {
      label: $t("upms.user.email"),
      prop: "email"
      // rules: [
      //   {
      //     validator: validateEmail,
      //     trigger: "blur"
      //   }
      // ]
    },
    {
      label: $t("upms.user.phone"),
      prop: "phone",
      span: 24,
      rules: [
        {
          required: false,
          message: $t("upms.user.enterPhoneNumber")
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
      label: $t("upms.user.avatar"),
      prop: "avatar",
      width: 130,
      dataType: "array",
      slot: true,
      formslot: true,
      span: 24,
      rules: [
        {
          type: "array",
          required: true,
          message: $t("upms.user.avatarRequired"),
          trigger: "change"
        }
      ]
    },
    {
      label: $t("upms.user.manageTenant"),
      prop: "tenantIds",
      overHidden: true,
      dataType: "array",
      span: 24,
      type: "checkbox",
      rules: [
        {
          required: true,
          message: $t("upms.user.selectTenant"),
          trigger: "blur"
        }
      ],
      props: {
        label: "name",
        value: "id"
      },
      dicUrl: "/upms/tenant/list",
      labelTip: $t("upms.user.selectTenantToManage")
    },

    {
      label: $t("upms.user.role"),
      prop: "roleIds",
      overHidden: true,
      dataType: "array",
      span: 24,
      type: "checkbox",
      rules: [
        {
          required: true,
          message: $t("upms.user.selectRole"),
          trigger: "blur"
        }
      ],
      props: {
        label: "roleName",
        value: "id"
      },
      dicUrl: "/upms/role/list"
    },
    {
      label: $t("upms.user.nickname"),
      prop: "nickName",
      span: 24,
      rules: [
        {
          required: true,
          message: $t("upms.user.enterNickname")
        },
        {
          min: 3,
          max: 20,
          message: $t("upms.role.roleNameLength"),
          trigger: "blur"
        }
      ]
    }
  ]
};

export const tableOptionDetail = {
  details: true,
  dialogDrag: false,
  border: true,
  index: false,
  indexLabel: $t("commons.indexLabel"),
  stripe: false,
  menuAlign: "center",
  align: "center",
  menuType: "text",
  searchShow: false,
  excelBtn: false,
  printBtn: false,
  addBtn: false,
  delBtn: false,
  viewBtn: false,
  submitBtn: false,
  emptyBtn: false,
  searchMenuSpan: 6,
  labelWidth: 110,
  labelPosition: "left",
  column: [
    {
      label: $t("upms.user.username"),
      prop: "username",
      editDisabled: true,
      search: true,
      readonly: true,
      disabled: true,
      rules: [
        {
          required: true,
          message: $t("upms.user.username") + $t("commons.notNull")
        },
        {
          min: 3,
          max: 20,
          message: $t("commons.lengthTips", { length: 20 }),
          trigger: "blur"
        },
        {
          validator: validateUserName,
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.user.nickName"),
      prop: "nickName",
      span: 12,
      readonly: true,
      disabled: true,
      rules: [
        {
          required: true,
          message: $t("upms.user.nickName") + $t("commons.notNull")
        },
        {
          min: 3,
          max: 20,
          message: $t("commons.lengthTips", { length: 20 }),
          trigger: "blur"
        }
      ]
    },
    // {
    //   label: $t("upms.user.roleIds"),
    //   prop: "roleIds",
    //   overHidden: true,
    //   readonly: true,
    //   disabled: true,
    //   dataType: "array",
    //   span: 24,
    //   type: "checkbox",
    //   rules: [
    //     {
    //       required: true,
    //       message: $t("upms.user.roleIds") + $t("commons.notNull"),
    //       trigger: "blur"
    //     }
    //   ],
    //   props: {
    //     label: "roleName",
    //     value: "id"
    //   },
    //   dicUrl: "/upms/role/list"
    // },
    // {
    //   label: $t("upms.user.type"),
    //   prop: "type",
    //   type: "radio",
    //   sortable: true,
    //   readonly: true,
    //   labelWidth: 130,
    //   search: true,
    //   minWidth: 110,
    //   span: 24,
    //   disabled: true,
    //   rules: [
    //     {
    //       required: true,
    //       message: $t("upms.user.type") + $t("commons.notNull"),
    //       trigger: "blur"
    //     }
    //   ],
    //   dicData: [
    //     {
    //       label: $t("upms.user.mallAdmin"),
    //       value: "1"
    //     },
    //     {
    //       label: $t("upms.user.storeAdmin"),
    //       value: "2"
    //     },
    //     {
    //       label: $t("upms.user.supplierUser"),
    //       value: "3"
    //     }
    //   ],
    //   control: val => {
    //     if (val == "2") {
    //       return {
    //         shopId: {
    //           display: true
    //         },
    //         isKefu: {
    //           display: true
    //         },
    //         supplierId: {
    //           display: false
    //         }
    //       };
    //     } else {
    //       if (val == "3") {
    //         return {
    //           supplierId: {
    //             display: true
    //           },
    //           isKefu: {
    //             display: false
    //           },
    //           shopId: {
    //             display: false
    //           }
    //         };
    //       } else {
    //         return {
    //           isKefu: {
    //             display: true
    //           },
    //           supplierId: {
    //             display: false
    //           }
    //         };
    //       }
    //       return {
    //         shopId: {
    //           display: false
    //         }
    //       };
    //     }
    //   }
    // },
    {
      label: $t("upms.user.lockFlag"),
      prop: "lockFlag",
      type: "radio",
      minWidth: 110,
      disabled: true,
      slot: true,
      labelWidth: 120,
      sortable: true,
      rules: [
        {
          required: true,
          message: $t("upms.user.lockFlag") + $t("commons.notNull"),
          trigger: "blur"
        }
      ],
      dicData: [
        {
          label: $t("commons.yes"),
          value: "0"
        },
        {
          label: $t("commons.no"),
          value: "9"
        }
      ]
    },
    // {
    //   label: $t("upms.user.isKefu"),
    //   prop: "isKefu",
    //   type: "radio",
    //   searchLabelWidth: 150,
    //   labelWidth: 180,
    //   disabled: true,
    //   hide: true,
    //   search: true,
    //   value: "0",
    //   labelTip: $t("upms.user.isKefuTip"),
    //   rules: [
    //     {
    //       required: true,
    //       message: $t("upms.user.isKefu") + $t("commons.notNull"),
    //       trigger: "blur"
    //     }
    //   ],
    //   dicData: [
    //     {
    //       label: $t("commons.close"),
    //       value: "0"
    //     },
    //     {
    //       label: $t("commons.open"),
    //       value: "1"
    //     }
    //   ]
    // },
    {
      label: $t("upms.user.phone"),
      prop: "phone",
      readonly: true,
      disabled: true,
      span: 12,
      rules: [
        {
          required: false,
          message: $t("upms.user.phone") + $t("commons.notNull")
        },
        {
          min: 11,
          max: 11,
          message: $t("commons.lengthTips", { length: 11 }),
          trigger: "blur"
        },
        {
          validator: validatePhone,
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.user.email"),
      disabled: true,
      prop: "email"
      // rules: [
      //   {
      //    required: true,
      //    message:  $t("commons.notNull")
      //    },
      //   {
      //     validator: validateEmail,
      //     trigger: "blur"
      //   }
      // ]
    },
    {
      label: $t("upms.user.avatar"),
      prop: "avatar",
      width: 130,
      slot: true,
      formslot: true,
      disabled: true,
      readonly: true,
      type: "upload",
      listType: "picture-img",
      span: 24,
      rules: [
        {
          required: true,
          message: $t("upms.user.avatar") + $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    }
  ]
};
