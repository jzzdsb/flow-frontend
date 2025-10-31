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
  indexLabel: "序号",
  sortable: true,
  selection: true,
  reserveSelection: true,
  menu: true,
  editBtn: true,
  delBtn: true,
  copyBtn: false,
  filterBtn: true,
  labelWidth: 125,
  searchLabelWidth: "auto",
  fit: true,
  column: [
    {
      label: $t("passport.todoinfo.id"),
      prop: "id",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      display: false,
      hide: true,
      maxlength: 32,
      showWordLimit: true,
      rules: [
        {
          max: 32,
          message: $t("commons.lengthTips", { length: 32 })
        }
      ]
    },
    {
      label: $t("passport.todoinfo.todoCode"),
      prop: "todoCode",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: true,
      maxlength: 32,
      width: 120,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("passport.todoinfo.todoCode")]),
          trigger: ["blur", "change"]
        },
        {
          max: 32,
          message: $t("commons.lengthTips", { length: 32 })
        }
      ]
    },
    {
      label: $t("passport.todoinfo.systemCode"),
      prop: "systemCode",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: true,
      maxlength: 32,
      width: 130,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("passport.todoinfo.systemCode")]),
          trigger: ["blur", "change"]
        },
        {
          max: 32,
          message: $t("commons.lengthTips", { length: 32 })
        }
      ]
    },
    {
      label: $t("passport.todoinfo.systemName"),
      prop: "systemName",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 64,
      width: 247,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("passport.todoinfo.systemName")]),
          trigger: ["blur", "change"]
        },
        {
          max: 64,
          message: $t("commons.lengthTips", { length: 64 })
        }
      ]
    },
    {
      label: $t("passport.todoinfo.title"),
      prop: "title",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 256,
      width: 240,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("passport.todoinfo.title")]),
          trigger: ["blur", "change"]
        },
        {
          max: 256,
          message: $t("commons.lengthTips", { length: 256 })
        }
      ]
    },
    {
      label: $t("passport.todoinfo.content"),
      prop: "content",
      type: "textarea",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 65535,
      showWordLimit: true,
      width: 348,
      rules: [
        {
          max: 65535,
          message: $t("commons.lengthTips", { length: 65535 })
        }
      ]
    },
    {
      label: $t("passport.todoinfo.priority"),
      prop: "priority",
      overHidden: true,
      sortable: true,
      type: "select",
      dicUrl: "/upms/dict/type/todo_priority",
      props: {
        label: "label",
        value: "value"
      },
      filterable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      width: 80,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("passport.todoinfo.priority")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("passport.todoinfo.status"),
      prop: "status",
      overHidden: true,
      sortable: true,
      search: true,
      type: "select",
      dicUrl: "/upms/dict/type/todo_status",
      props: {
        label: "label",
        value: "value"
      },
      filterable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("passport.todoinfo.status")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("passport.todoinfo.todoAssignee"),
      prop: "todoAssignees",
      overHidden: true,
      sortable: true,
      type: "select",
      multiple: true,
      button: true,
      dicUrl: "/passport/user/getProcessor",
      props: {
        label: "label",
        value: "value"
      },
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 64,
      showWordLimit: true
    },
    {
      label: $t("passport.todoinfo.createId"),
      prop: "createId",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      display: false,
      editDisabled: true,
      viewDisabled: true,
      hide: true,
      maxlength: 32,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("passport.todoinfo.createId")]),
          trigger: ["blur", "change"]
        },
        {
          max: 32,
          message: $t("commons.lengthTips", { length: 32 })
        }
      ]
    },
    {
      label: $t("passport.todoinfo.updateId"),
      prop: "updateId",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      display: false,
      editDisabled: true,
      width: 120,
      viewDisabled: true,
      hide: true,
      maxlength: 32,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("passport.todoinfo.updateId")]),
          trigger: ["blur", "change"]
        },
        {
          max: 32,
          message: $t("commons.lengthTips", { length: 32 })
        }
      ]
    },
    {
      label: $t("passport.todoinfo.createTime"),
      prop: "createTime",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      display: false,
      editDisabled: true,
      width: 150,
      viewDisabled: false,
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("passport.todoinfo.createTime")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("passport.todoinfo.expireTime"),
      prop: "expireTime",
      type: "date",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      width: 100,
      rules: []
    },
    {
      label: $t("passport.todoinfo.updateTime"),
      prop: "updateTime",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      display: false,
      editDisabled: true,
      width: 150,
      viewDisabled: false,
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("passport.todoinfo.updateTime")]),
          trigger: ["blur", "change"]
        }
      ]
    }
  ]
};
