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
import { getList } from "@/api/upms/role";

const validateRoleName = (rule, value, callback) => {
  if ((window as any).openType === "edit") {
    callback();
  } else {
    getList({
      roleName: value
    }).then(response => {
      const data = response.data;
      if (data.length > 0) {
        callback(new Error($t("upms.role.roleNameExists")));
      } else {
        callback();
      }
    });
  }
};

const validateRoleCode = (rule, value, callback) => {
  if ((window as any).openType === "edit") {
    callback();
  } else {
    getList({
      roleCode: value
    }).then(response => {
      const data = response.data;
      if (data.length > 0) {
        callback(new Error($t("upms.role.roleCodeExists")));
      } else {
        callback();
      }
    });
  }
};
//系统页面
export const tableOption = {
  dialogDrag: false,
  border: true,
  index: true,
  indexLabel: $t("commons.indexLabel"),
  indexWidth: 80,
  stripe: true,
  menuAlign: "center",
  align: "center",
  editBtn: false,
  delBtn: false,
  viewBtn: false,
  excelBtn: false,
  printBtn: false,
  menuType: "text",
  labelWidth: 130,
  searchMenuSpan: 6,
  labelPosition: "left",
  column: [
    {
      label: $t("upms.role.roleName"),
      prop: "roleName",
      span: 24,
      rules: [
        {
          required: true,
          message: $t("upms.role.roleName") + $t("commons.notNull"),
          trigger: "blur"
        },
        {
          min: 2,
          max: 20,
          message: $t("commons.lengthRangeTip", { min: 2, max: 20 }),
          trigger: "blur"
        },
        {
          validator: validateRoleName,
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.role.roleCode"),
      prop: "roleCode",
      span: 24,
      rules: [
        {
          required: true,
          message: $t("upms.role.roleCode") + $t("commons.notNull"),
          trigger: "blur"
        },
        {
          max: 20,
          message: $t("commons.lengthTips", { length: 20 }),
          trigger: "blur"
        },
        {
          validator: validateRoleCode,
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.role.roleDesc"),
      prop: "roleDesc",
      overHidden: true,
      span: 24,
      rules: [
        {
          required: true,
          message: $t("upms.role.roleDesc") + $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    },
    {
      width: 180,
      label: $t("upms.role.dsType"),
      prop: "dsType",
      type: "select",
      span: 24,
      sortable: true,
      rules: [
        {
          required: true,
          message: $t("upms.role.dsType") + $t("commons.notNull"),
          trigger: "blur"
        }
      ],
      dicData: [
        {
          label: $t("upms.role.all"),
          value: 0
        },
        {
          label: $t("upms.role.custom"),
          value: 1
        },
        {
          label: $t("upms.role.currentAndSub"),
          value: 2
        },
        {
          label: $t("upms.role.current"),
          value: 3
        }
      ]
    },
    {
      label: $t("upms.role.dsScope"),
      prop: "dsScope",
      formslot: true,
      showColumn: false,
      labelTip: $t("upms.role.diyRoleTip"),
      hide: true
    },
    {
      label: $t("commons.createTime"),
      prop: "createTime",
      type: "datetime",
      format: "YYYY-MM-DD HH:mm",
      valueFormat: "YYYY-MM-DD HH:mm:ss",
      editDisplay: false,
      addDisplay: false,
      sortable: true,
      span: 24
    }
  ]
};

// 平台页面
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
  menuType: "text",
  searchMenuSpan: 6,
  labelWidth: 130,
  column: [
    {
      label: $t("upms.role.roleName"),
      prop: "roleName",
      span: 24,
      rules: [
        {
          required: true,
          message: $t("upms.role.roleNameRequired"),
          trigger: "blur"
        },
        {
          min: 3,
          max: 20,
          message: $t("upms.role.roleNameLength"),
          trigger: "blur"
        },
        {
          validator: validateRoleName,
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.role.roleCode"),
      prop: "roleCode",
      span: 24,
      editDisabled: true,
      rules: [
        {
          required: true,
          message: $t("upms.role.roleCodeRequired"),
          trigger: "blur"
        },
        {
          min: 3,
          max: 20,
          message: $t("upms.role.roleNameLength"),
          trigger: "blur"
        },
        {
          validator: validateRoleCode,
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.role.roleDescription"),
      prop: "roleDesc",
      overHidden: true,
      span: 24,
      rules: [
        {
          required: true,
          message: $t("upms.role.roleDescriptionRequired"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("commons.createTime"),
      prop: "createTime",
      type: "datetime",
      format: "YYYY-MM-DD HH:mm",
      valueFormat: "YYYY-MM-DD HH:mm:ss",
      editDisplay: false,
      addDisplay: false,
      sortable: true,
      span: 24
    }
  ]
};
