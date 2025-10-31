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
  labelWidth: 120,
  searchLabelWidth: 120,
  headerAlign: "center",
  headerCellStyle: {
    whiteSpace: "nowrap" // 禁止换行
  },
  column: [
    {
      label: $t("passport.meetinginfo.id"),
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
          message: $t("commons.notNull", [$t("passport.meetinginfo.id")]),
          trigger: ["blur", "change"]
        },
        {
          max: 32,
          message: $t("commons.lengthTips", { length: 32 })
        }
      ]
    },
    {
      label: $t("passport.meetinginfo.meetingCode"),
      prop: "meetingCode",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 32,
      width: 110,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("passport.meetinginfo.meetingCode")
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
      label: $t("passport.meetinginfo.systemCode"),
      prop: "systemCode",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 32,
      width: 120,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("passport.meetinginfo.systemCode")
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
      label: $t("passport.meetinginfo.systemName"),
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
      width: 120,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("passport.meetinginfo.systemName")
          ]),
          trigger: ["blur", "change"]
        },
        {
          max: 64,
          message: $t("commons.lengthTips", { length: 64 })
        }
      ]
    },
    {
      label: $t("passport.meetinginfo.title"),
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
      width: 120,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("passport.meetinginfo.title")]),
          trigger: ["blur", "change"]
        },
        {
          max: 256,
          message: $t("commons.lengthTips", { length: 256 })
        }
      ]
    },
    {
      label: $t("passport.meetinginfo.content"),
      prop: "content",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 65535,
      width: 120,
      showWordLimit: true,
      rules: [
        {
          max: 65535,
          message: $t("commons.lengthTips", { length: 65535 })
        }
      ]
    },
    {
      label: $t("passport.meetinginfo.priority"),
      prop: "priority",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("passport.meetinginfo.priority")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("passport.meetinginfo.meetingType"),
      prop: "meetingType",
      overHidden: true,
      sortable: true,
      search: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      width: 120,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("passport.meetinginfo.meetingType")
          ]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("passport.meetinginfo.startDate"),
      prop: "startDate",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      display: false,
      editDisabled: true,
      viewDisabled: false,
      hide: false,
      width: 120,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("passport.meetinginfo.startDate")
          ]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("passport.meetinginfo.startTime"),
      prop: "startTime",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      display: false,
      editDisabled: true,
      viewDisabled: false,
      hide: false,
      width: 120,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("passport.meetinginfo.startTime")
          ]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("passport.meetinginfo.endTime"),
      prop: "endTime",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      display: false,
      editDisabled: true,
      viewDisabled: false,
      hide: false,
      width: 120,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("passport.meetinginfo.endTime")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("passport.meetinginfo.location"),
      prop: "location",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 256,
      showWordLimit: true,
      width: 120,
      rules: [
        {
          max: 256,
          message: $t("commons.lengthTips", { length: 256 })
        }
      ]
    },
    {
      label: $t("passport.meetinginfo.onlineUrl"),
      prop: "onlineUrl",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 512,
      width: 120,
      showWordLimit: true,
      rules: [
        {
          max: 512,
          message: $t("commons.lengthTips", { length: 512 })
        }
      ]
    },
    {
      label: $t("passport.meetinginfo.roomCode"),
      prop: "roomCode",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 32,
      width: 120,
      showWordLimit: true,
      rules: [
        {
          max: 32,
          message: $t("commons.lengthTips", { length: 32 })
        }
      ]
    },
    {
      label: $t("passport.meetinginfo.status"),
      prop: "status",
      overHidden: true,
      sortable: true,
      search: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      width: 120,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("passport.meetinginfo.status")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("passport.meetinginfo.createTime"),
      prop: "createTime",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      display: false,
      editDisabled: true,
      viewDisabled: true,
      hide: true,
      width: 120,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("passport.meetinginfo.createTime")
          ]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("passport.meetinginfo.updateTime"),
      prop: "updateTime",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      display: false,
      editDisabled: true,
      viewDisabled: true,
      hide: true,
      width: 120,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("passport.meetinginfo.updateTime")
          ]),
          trigger: ["blur", "change"]
        }
      ]
    }
  ]
};
