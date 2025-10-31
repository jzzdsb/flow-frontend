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
  headerAlign: "center",
  align: "center",
  border: true,
  viewBtn: true,
  labelPosition: "left",
  column: [
    {
      label: $t("upms.menu.parentId"),
      prop: "parentId",
      type: "tree",
      hide: true,
      span: 11,
      checkStrictly: true,
      props: {
        label: "name",
        value: "id"
      },
      rules: [
        {
          required: true,
          message: $t("upms.menu.parentId") + $t("commons.notNull"),
          trigger: "change"
        }
      ],
      control: val => {
        if (val === "0") {
          return {
            isAppMode: {
              display: true
            }
          };
        } else {
          return {
            isAppMode: {
              display: false
            }
          };
        }
      }
    },
    {
      label: $t("upms.menu.name"),
      prop: "name",
      align: "left",
      width: 260,
      offset: 1,
      span: 12,
      rules: [
        {
          required: true,
          message: $t("upms.menu.name") + $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("commons.type"),
      prop: "type",
      type: "select",
      span: 11,
      width: 100,
      value: "0",
      rules: [
        {
          required: true,
          message: $t("upms.menu.type") + $t("commons.notNull"),
          trigger: "blur"
        }
      ],
      dicData: [
        {
          label: $t("upms.menu.menu"),
          value: "0"
        },
        {
          label: $t("upms.menu.button"),
          value: "1"
        }
      ],
      control: (val, form) => {
        // 如果是菜单类型才能设置缓存
        if (form.type == "0") {
          return {
            keepAlive: {
              display: true
            },
            path: {
              display: true,
              rules: [
                {
                  required: true,
                  message: $t("commons.notNull"),
                  trigger: "blur"
                }
              ]
            },
            isAppMode: {
              display: true
            },
            component: {
              display: true,
              rules: [
                {
                  required: true,
                  message: $t("commons.notNull"),
                  trigger: "blur"
                }
              ]
            }
          };
        } else {
          return {
            keepAlive: {
              display: false
            },
            path: {
              display: false
            },
            isAppMode: {
              display: false
            },
            component: {
              display: false
            }
          };
        }
      }
    },
    {
      label: $t("upms.menu.permission"),
      offset: 1,
      span: 12,
      // labelWidth: 120,
      labelTip: $t("upms.menu.buttonPermissionControl"),
      prop: "permission"
    },
    {
      label: $t("upms.menu.sort"),
      type: "number",
      width: 100,
      span: 11,
      prop: "sort",
      rules: [
        {
          required: true,
          message: $t("upms.menu.sort") + $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("upms.menu.icon"),
      width: 100,
      offset: 1,
      span: 12,
      prop: "icon"
    },
    {
      label: $t("upms.menu.component"),
      prop: "component",
      labelTip: $t("upms.menu.componentTip"),
      span: 11,
      tips: "Component"
    },
    {
      label: $t("upms.menu.path"),
      offset: 1,
      span: 12,
      prop: "path",
      tips: "Path"
    },
    {
      label: $t("upms.menu.keepAlive"),
      prop: "keepAlive",
      type: "radio",
      display: false,
      hide: true,
      span: 12,
      labelWidth: 120,
      value: "1",
      dicData: [
        {
          label: $t("upms.menu.cache"),
          value: "0"
        },
        {
          label: $t("upms.menu.noCache"),
          value: "1"
        }
      ]
    },
    {
      label: $t("upms.menu.visibleStatus"),
      prop: "visibleStatus",
      type: "radio",
      span: 12,
      labelWidth: 120,
      value: "0",
      dicData: [
        {
          label: $t("upms.menu.visible"),
          value: "0"
        },
        {
          label: $t("upms.menu.hidden"),
          value: "1"
        }
      ]
    },
    {
      label: $t("upms.menu.isAppMode"),
      prop: "isAppMode",
      type: "radio",
      span: 12,
      labelWidth: 120,
      value: "0",
      dicData: [
        {
          label: $t("upms.menu.normalMenu"),
          value: "0"
        },
        {
          label: $t("upms.menu.appMenu"),
          value: "1"
        }
      ],
      control: val => {
        if (val === "1") {
          return {
            appMenuWhiteList: {
              display: true
            }
          };
        } else {
          return {
            appMenuWhiteList: {
              display: false
            }
          };
        }
      }
    },
    {
      label: $t("upms.menu.appMenuWhiteList"),
      span: 12,
      type: "select",
      dataType: "string",
      filterable: true,
      multiple: true,
      prop: "appMenuWhiteList",
      tips: "AppMenuWhiteList",
      props: {
        label: "name",
        value: "id"
      },
      dicUrl: "/upms/menu/tops",
      display: row => {
        console.log("当前 parentId:", row?.parentId); // 调试
        return row?.parentId === 0;
      }
    },
    {
      label: $t("commons.createTime"),
      prop: "createTime",
      hide: true,
      editDisplay: false,
      addDisplay: false
    },
    {
      label: $t("upms.menu.updateTime"),
      prop: "updateTime",
      hide: true,
      editDisplay: false,
      addDisplay: false
    }
  ]
};
