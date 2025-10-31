import { useI18n } from "@/locales/setupI18n";
const { $t } = useI18n();
export const tableOptionDialog = {
  dialogDrag: true,
  dialogMenuPosition: "right",
  border: true,
  stripe: true,
  menuAlign: "center",
  align: "center",
  menuType: "text" || "menu" || "icon",
  searchShow: false,
  excelBtn: false,
  printBtn: false,
  viewBtn: false,
  searchMenuSpan: 6,
  columnSort: false,
  filters: false,
  index: true,
  sortable: true,
  selection: false,
  reserveSelection: true,
  menu: false,
  editBtn: false,
  delBtn: false,
  copyBtn: false,
  filterBtn: false,
  labelWidth: 120,
  searchLabelWidth: "auto",
  column: [
    {
      label: $t("passport.sysmessage.messageCode"),
      prop: "messageCode",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 32,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("passport.sysmessage.messageCode")
          ]),
          trigger: ["blur", "change"]
        },
        {
          max: 32,
          message: $t("commons.lengthTips", { length: 32 })
        }
      ]
    },
    {
      label: $t("passport.sysmessage.messageTitle"),
      prop: "messageTitle",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      type: "textarea",
      minRows: 0,
      maxRows: 1000,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 256,
      width: 200,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("passport.sysmessage.messageTitle")
          ]),
          trigger: ["blur", "change"]
        },
        {
          max: 256,
          message: $t("commons.lengthTips", { length: 256 })
        }
      ]
    },
    {
      label: $t("passport.sysmessage.messageContent"),
      prop: "messageContent",
      overHidden: true,
      sortable: true,
      type: "textarea",
      minRows: 0,
      maxRows: 1000,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      width: 350,
      maxlength: 65535,
      showWordLimit: true,
      rules: [
        {
          max: 65535,
          message: $t("commons.lengthTips", { length: 65535 })
        }
      ]
    },
    {
      label: $t("passport.sysmessage.messageType"),
      prop: "messageType",
      overHidden: true,
      sortable: true,
      search: false,
      type: "select",
      dicUrl: "/upms/dict/type/sys_message_type",
      props: {
        label: "label",
        value: "value"
      },
      filterable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      rules: []
    }
  ]
};
