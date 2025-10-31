import { useI18n } from "@/locales/setupI18n";
const { $t } = useI18n();
export const tableOption = {
  dialogDrag: true,
  dialogMenuPosition: "right",
  border: true,
  stripe: true,
  menuAlign: "center",
  align: "center",
  menuType: "text",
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
  searchLabelWidth: "auto",
  column: [
    {
      label: $t("passport.appinfomanage.id"),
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
          message: $t("commons.notNull", [$t("passport.appinfomanage.id")]),
          trigger: ["blur", "change"]
        },
        {
          max: 32,
          message: $t("commons.lengthTips", { length: 32 })
        }
      ]
    },
    {
      label: $t("passport.appinfomanage.enable"),
      prop: "enable",
      overHidden: true,
      sortable: true,
      type: "select",
      dicUrl: "/upms/dict/type/app_enable",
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
          message: $t("commons.notNull", [$t("passport.appinfomanage.enable")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("passport.appinfomanage.monitorStatus"),
      prop: "monitorStatus",
      type: "select",
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      dicData: [
        {
          label: "正常",
          value: 0
        },
        {
          label: "维护中",
          value: 1
        }
      ]
    },
    {
      label: $t("passport.appinfomanage.appType"),
      prop: "appType",
      overHidden: true,
      sortable: true,
      search: true,
      type: "select",
      dicUrl: "/upms/dict/type/app_type",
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
          message: $t("commons.notNull", [
            $t("passport.appinfomanage.appType")
          ]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("passport.appinfomanage.code"),
      prop: "code",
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
          message: $t("commons.notNull", [$t("passport.appinfomanage.code")]),
          trigger: ["blur", "change"]
        },
        {
          max: 32,
          message: $t("commons.lengthTips", { length: 32 })
        }
      ]
    },
    {
      label: $t("passport.appinfomanage.name"),
      prop: "name",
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
          required: true,
          message: $t("commons.notNull", [$t("passport.appinfomanage.name")]),
          trigger: ["blur", "change"]
        },
        {
          max: 64,
          message: $t("commons.lengthTips", { length: 64 })
        }
      ]
    },
    {
      label: $t("passport.appinfomanage.icon"),
      prop: "icon",
      slot: true,
      listType: "picture-img",
      type: "upload",
      loadText: "附件上传中，请稍等",
      accept: "image/png, image/jpeg",
      action: "/upms/file/upload/out?fileType=image&dir=passport/appinfomanage",
      propsHttp: {
        url: "link"
      }
    },
    {
      label: $t("passport.appinfomanage.sort"),
      prop: "sort",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      rules: []
    },
    {
      label: $t("passport.appinfomanage.url"),
      prop: "url",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 2048,
      showWordLimit: true,
      rules: [
        {
          max: 2048,
          message: $t("commons.lengthTips", { length: 2048 })
        }
      ]
    },
    {
      label: $t("passport.appinfomanage.createId"),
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
      label: $t("passport.appinfomanage.updateId"),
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
    },
    {
      label: $t("passport.appinfomanage.createTime"),
      prop: "createTime",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      viewDisabled: true,
      hide: true,
      rules: []
    },
    {
      label: $t("passport.appinfomanage.updateTime"),
      prop: "updateTime",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      viewDisabled: true,
      hide: true,
      rules: []
    }
  ]
};
