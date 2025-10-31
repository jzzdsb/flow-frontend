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
import { getList } from "@/api/upms/organ";

const validateCode = (rule, value, callback) => {
  if ((window as any).openType === "edit") {
    callback();
  } else {
    getList({
      code: value
    }).then(response => {
      const data = response.data;
      if (data.length > 0) {
        callback(new Error($t("upms.organ.orgCodeExists")));
      } else {
        callback();
      }
    });
  }
};

export const tableOption = {
  dialogDrag: true,
  headerAlign: "center",
  align: "center",
  border: true,
  viewBtn: true,
  defaultExpandAll: true,
  searchMenuSpan: 6,
  labelPosition: "left",
  column: [
    {
      label: $t("upms.organ.parentId"),
      prop: "parentId",
      type: "tree",
      hide: true,
      span: 11,
      defaultExpandAll: true,
      checkStrictly: true,
      width: 260,
      props: {
        label: "name",
        value: "id"
      },
      rules: [
        {
          required: true,
          message: $t("upms.organ.parentId") + $t("commons.notNull"),
          trigger: "change"
        }
      ]
    },
    {
      label: $t("upms.organ.name"),
      prop: "name",
      align: "left",
      offset: 1,
      span: 12,
      width: 260,
      rules: [
        {
          required: true,
          message: $t("upms.organ.name") + $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.organ.type"),
      prop: "type",
      type: "select",
      span: 11,
      dicUrl: "/upms/dict/type/organ_type",
      rules: [
        {
          required: true,
          message: $t("upms.organ.type") + $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.organ.code"),
      hide: true,
      offset: 1,
      span: 12,
      prop: "code",
      editDisabled: true,
      rules: [
        {
          required: true,
          message: $t("upms.organ.code") + $t("commons.notNull"),
          trigger: "blur"
        },
        {
          validator: validateCode,
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.organ.sort"),
      type: "number",
      span: 11,
      prop: "sort",
      rules: [
        {
          required: true,
          message: $t("upms.organ.sort") + $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.organ.phone"),
      hide: true,
      offset: 1,
      span: 12,
      prop: "phone"
    },
    {
      label: $t("upms.organ.fax"),
      span: 11,
      hide: true,
      prop: "fax"
    },
    {
      label: $t("upms.organ.email"),
      hide: true,
      offset: 1,
      span: 12,
      prop: "email"
    },
    {
      label: $t("upms.organ.address"),
      hide: true,
      span: 11,
      prop: "address"
    },
    {
      label: $t("upms.organ.remarks"),
      hide: true,
      offset: 1,
      span: 12,
      prop: "remarks"
    },
    {
      label: $t("commons.createTime"),
      prop: "createTime",
      span: 11,
      editDisplay: false,
      addDisplay: false
    },
    {
      label: $t("upms.organ.updateTime"),
      prop: "updateTime",
      hide: true,
      editDisplay: false,
      addDisplay: false
    }
  ]
};
