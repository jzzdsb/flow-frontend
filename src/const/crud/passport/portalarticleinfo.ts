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
  searchLabelWidth: "auto",
  column: [
    {
      label: $t("passport.portalarticleinfo.id"),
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
          message: $t("commons.notNull", [$t("passport.portalarticleinfo.id")]),
          trigger: ["blur", "change"]
        },
        {
          max: 32,
          message: $t("commons.lengthTips", { length: 32 })
        }
      ]
    },
    {
      label: $t("passport.portalarticleinfo.enable"),
      prop: "enable",
      overHidden: true,
      sortable: true,
      type: "select",
      dicUrl: "/upms/dict/type/article_enable",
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
            $t("passport.portalarticleinfo.enable")
          ]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("passport.portalarticleinfo.enableTime"),
      prop: "enableTime",
      type: "date",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      rules: [
        {
          required: true,
          message: "请选择日期",
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("passport.portalarticleinfo.picUrl"),
      prop: "picUrl",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 500,
      showWordLimit: true,
      rules: [
        {
          max: 500,
          message: $t("commons.lengthTips", { length: 500 })
        }
      ]
    },
    {
      label: $t("passport.portalarticleinfo.jumpUrl"),
      prop: "jumpUrl",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 500,
      showWordLimit: true,
      rules: [
        {
          max: 500,
          message: $t("commons.lengthTips", { length: 500 })
        }
      ]
    },
    {
      label: $t("passport.portalarticleinfo.articleCategory"),
      prop: "articleCategory",
      overHidden: true,
      sortable: true,
      type: "select",
      dicUrl: "/passport/portalarticlecategory/article/article_category",
      props: {
        label: "label",
        value: "value"
      },
      filterable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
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
      label: $t("passport.portalarticleinfo.authorName"),
      prop: "authorName",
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
      label: $t("passport.portalarticleinfo.articleTitle"),
      prop: "articleTitle",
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
          required: true,
          message: $t("commons.notNull", [
            $t("passport.portalarticleinfo.articleTitle")
          ]),
          trigger: ["blur", "change"]
        },
        {
          max: 100,
          message: $t("commons.lengthTips", { length: 100 })
        }
      ]
    },
    {
      label: $t("passport.portalarticleinfo.articleIntroduction"),
      prop: "articleIntroduction",
      overHidden: true,
      sortable: true,
      type: "textarea",
      minRows: 0,
      maxRows: 1000,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 500,
      showWordLimit: true,
      rules: [
        {
          max: 500,
          message: $t("commons.lengthTips", { length: 500 })
        }
      ]
    },
    {
      label: $t("passport.portalarticleinfo.articleContent"),
      prop: "articleContent",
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
      ]
    },
    {
      label: $t("passport.portalarticleinfo.originalUrl"),
      prop: "originalUrl",
      overHidden: true,
      sortable: true,
      search: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 1024,
      showWordLimit: true,
      rules: [
        {
          max: 1024,
          message: $t("commons.lengthTips", { length: 1024 })
        }
      ]
    },
    {
      label: $t("passport.portalarticleinfo.createId"),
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
      label: $t("passport.portalarticleinfo.updateId"),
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
      label: $t("passport.portalarticleinfo.createTime"),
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
      label: $t("passport.portalarticleinfo.updateTime"),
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
