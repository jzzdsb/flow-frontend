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
  searchMenuSpan: 6,
  columnSort: true,
  filters: true,
  index: true,
  sortable: true,
  selection: true,
  reserveSelection: true,
  menu: true,
  viewBtn: true,
  editBtn: true,
  delBtn: true,
  copyBtn: false,
  filterBtn: true,
  labelWidth: 120,
  searchLabelWidth: "auto",
  column: [
    {
      label: $t("passport.sysmessage.id"),
      prop: "id",
      hide: true,
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      display: false,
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
      label: $t("passport.sysmessage.fileId"),
      prop: "fileId",
      slot: true,
      fileText: "附件上传",
      loadText: "附件上传中，请稍等",
      action: "/upms/file/upload?fileType=file&dir=/passport/sysmessage",
      hide: true,
      propsHttp: {
        res: "data"
      }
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
      maxlength: 65535,
      showWordLimit: true,
      rules: [
        {
          max: 65535,
          message: $t("commons.lengthTips", { length: 65535 })
        }
      ],
      span: 24
    },
    // {
    //   label: $t("passport.sysmessage.messageType"),
    //   prop: "messageType",
    //   overHidden: true,
    //   sortable: true,
    //   search: true,
    //   type: "select",
    //   dicUrl: "/upms/dict/type/sys_message_type",
    //   props: {
    //     label: "label",
    //     value: "value"
    //   },
    //   filterable: true,
    //   addDisabled: false,
    //   editDisabled: false,
    //   viewDisabled: false,
    //   hide: false,
    //   rules: []
    // },

    {
      label: $t("passport.sysmessage.updateTime"),
      prop: "updateTime",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      viewDisabled: true,
      hide: true,
      rules: []
    },
    {
      label: $t("passport.sysmessage.createTime"),
      prop: "createTime",
      overHidden: true,
      // sortable: true,
      addDisabled: true,
      editDisabled: true,
      viewDisabled: true,
      // hide: true,
      rules: []
    },
    {
      label: $t("passport.sysmessage.createId"),
      prop: "createId",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      viewDisabled: true,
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
      label: $t("passport.sysmessage.updateId"),
      prop: "updateId",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      viewDisabled: true,
      hide: true,
      maxlength: 32,
      showWordLimit: true,
      rules: [
        {
          max: 32,
          message: $t("commons.lengthTips", { length: 32 })
        }
      ]
    }
  ]
};
