import { useI18n } from "@/locales/setupI18n";

const { $t } = useI18n();
export const tableOption = {
  dialogDrag: true,
  dialogMenuPosition: "right",
  border: true,
  stripe: true,
  menuAlign: "center",
  align: "center",
  menuType: "text" || "menu" || "icon",
  searchShow: true,
  excelBtn: true,
  printBtn: true,
  viewBtn: true,
  searchMenuSpan: 6,
  columnSort: true,
  filters: true,
  index: true,
  sortable: true,
  selection: true,
  reserveSelection: true,
  menu: true,
  editBtn: true,
  delBtn: true,
  copyBtn: false,
  filterBtn: true,
  labelWidth: 220,
  searchLabelWidth: 220,
  searchClearable: true,
  searchLabelPosition: "right",
  resizable: true,
  labelPosition: "right",
  column: [
    {
      label: $t("base.spi.id"),
      prop: "id",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      display: false,
      maxlength: 32,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("base.spi.id")]),
          trigger: ["blur", "change"]
        },
        {
          max: 32,
          message: $t("commons.lengthTips", { length: 32 })
        }
      ]
    },
    {
      label: $t("base.spi.interfaceName"),
      prop: "interfaceName",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 255,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("base.spi.interfaceName")]),
          trigger: ["blur", "change"]
        },
        {
          max: 255,
          message: $t("commons.lengthTips", { length: 255 })
        }
      ]
    },
    {
      label: $t("base.spi.implName"),
      prop: "implName",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 255,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("base.spi.implName")]),
          trigger: ["blur", "change"]
        },
        {
          max: 255,
          message: $t("commons.lengthTips", { length: 255 })
        }
      ]
    },
    {
      label: $t("base.spi.displayName"),
      prop: "displayName",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 100,
      showWordLimit: true,
      rules: [
        {
          max: 100,
          message: $t("commons.lengthTips", { length: 100 })
        }
      ]
    },
    {
      label: $t("base.spi.actualClass"),
      prop: "actualClass",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 255,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("base.spi.actualClass")]),
          trigger: ["blur", "change"]
        },
        {
          max: 255,
          message: $t("commons.lengthTips", { length: 255 })
        }
      ]
    },
    {
      label: $t("base.spi.priority"),
      prop: "priority",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      type: "number",
      value: 50,
      max: 100,
      min: 1,
      rules: []
    },
    {
      label: $t("base.spi.scope"),
      prop: "scope",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 20,
      showWordLimit: true,
      value: "singleton",
      type: "radio",
      dicData: [
        {
          label: "单例模式",
          value: "singleton"
        },
        {
          label: "原型模式",
          value: "prototype"
        },
        {
          label: "请求作用域",
          value: "request"
        },
        {
          label: "线程作用域",
          value: "thread"
        }
      ],
      rules: [
        {
          max: 20,
          message: $t("commons.lengthTips", { length: 20 })
        }
      ]
    },
    {
      label: $t("base.spi.version"),
      prop: "version",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 32,
      showWordLimit: true,
      value: "1.0",
      rules: [
        {
          max: 32,
          message: $t("commons.lengthTips", { length: 32 })
        }
      ]
    },
    {
      label: $t("base.spi.groupName"),
      prop: "groupName",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 64,
      showWordLimit: true,
      rules: [
        {
          max: 64,
          message: $t("commons.lengthTips", { length: 64 })
        }
      ]
    },
    {
      label: $t("base.spi.enabled"),
      prop: "enabled",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 1,
      showWordLimit: true,
      value: "1",
      type: "radio",
      dicData: [
        {
          label: "是",
          value: "1"
        },
        {
          label: "否",
          value: "0"
        }
      ],
      rules: [
        {
          max: 1,
          message: $t("commons.lengthTips", { length: 1 })
        }
      ]
    },
    {
      label: $t("base.spi.createId"),
      prop: "createId",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      viewDisabled: true,
      hide: true,
      maxlength: 50,
      showWordLimit: true,
      rules: [
        {
          max: 50,
          message: $t("commons.lengthTips", { length: 50 })
        }
      ]
    },
    {
      label: $t("base.spi.createTime"),
      prop: "createTime",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      display: false,
      editDisabled: true,
      display: false,
      viewDisabled: false,
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("base.spi.createTime")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("base.spi.updateId"),
      prop: "updateId",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      display: false,
      editDisabled: true,
      viewDisabled: true,
      hide: true,
      maxlength: 50,
      showWordLimit: true,
      rules: [
        {
          max: 50,
          message: $t("commons.lengthTips", { length: 50 })
        }
      ]
    },
    {
      label: $t("base.spi.updateTime"),
      prop: "updateTime",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      display: false,
      viewDisabled: false,
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("base.spi.updateTime")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("base.spi.implConfig"),
      prop: "implConfig",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 65535,
      showWordLimit: true,
      type: "textarea",
      rules: [
        {
          max: 65535,
          message: $t("commons.lengthTips", { length: 65535 })
        }
      ]
    },
    {
      label: $t("base.spi.conditions"),
      prop: "conditions",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 512,
      showWordLimit: true,
      type: "textarea",
      rules: [
        {
          max: 512,
          message: $t("commons.lengthTips", { length: 512 })
        }
      ]
    },
    {
      label: $t("base.spi.remark"),
      prop: "remark",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 2000,
      showWordLimit: true,
      type: "textarea",
      rules: [
        {
          max: 2000,
          message: $t("commons.lengthTips", { length: 2000 })
        }
      ]
    },
    {
      label: $t("base.spi.extValue"),
      prop: "extValue",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 65535,
      showWordLimit: true,
      type: "textarea",
      rules: [
        {
          max: 65535,
          message: $t("commons.lengthTips", { length: 65535 })
        }
      ]
    }
  ]
};
