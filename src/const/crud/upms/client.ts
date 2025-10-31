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
  labelPosition: "left",
  column: [
    {
      width: 150,
      label: $t("upms.client.id"),
      prop: "id",
      span: 11,
      align: "center",
      sortable: true,
      editDisabled: true,
      rules: [
        {
          required: true,
          message: $t("upms.client.id") + $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.client.clientSecret"),
      prop: "clientSecret",
      align: "center",
      sortable: true,
      overHidden: true,
      width: 120,
      offset: 1,
      span: 12,
      rules: [
        {
          required: true,
          message: $t("upms.client.clientSecret") + $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.client.scope"),
      prop: "scope",
      span: 11,
      align: "center",
      rules: [
        {
          required: true,
          message: $t("upms.client.scope") + $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.client.authorizedGrantTypes"),
      prop: "authorizedGrantTypes",
      align: "center",
      type: "checkbox",
      dicUrl: "/upms/dict/type/authorized_grant_types",
      overHidden: true,
      offset: 1,
      span: 12,
      rules: [
        {
          required: true,
          message:
            $t("upms.client.authorizedGrantTypes") + $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.client.webServerRedirectUri"),
      prop: "webServerRedirectUri",
      align: "center",
      span: 11,
      hide: true
    },
    {
      label: $t("upms.client.authorities"),
      prop: "authorities",
      align: "center",
      offset: 1,
      span: 12,
      hide: true
    },
    {
      label: $t("upms.client.autoapprove"),
      prop: "autoapprove",
      align: "center",
      span: 11,
      type: "radio",
      dicUrl: "/upms/dict/type/true_false",
      hide: true,
      rules: [
        {
          required: true,
          message: $t("upms.client.autoapprove") + $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.client.accessTokenValidity"),
      prop: "accessTokenValidity",
      type: "number",
      min: 0,
      labelWidth: 120,
      offset: 1,
      span: 12,
      precision: 0,
      align: "center"
    },
    {
      label: $t("upms.client.refreshTokenValidity"),
      prop: "refreshTokenValidity",
      type: "number",
      min: 0,
      span: 11,
      labelWidth: 120,
      precision: 0,
      align: "center"
    },
    {
      label: $t("upms.client.additionalInformation"),
      prop: "additionalInformation",
      align: "center",
      offset: 1,
      span: 12,
      hide: true
    },
    {
      label: $t("upms.client.resourceIds"),
      prop: "resourceIds",
      align: "center",
      span: 11,
      hide: true
    }
  ]
};
