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
      label: $t("passport.portalarticlecategory.id"),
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
          message: $t("commons.notNull",[ $t("passport.portalarticlecategory.id") ]),
          trigger: ["blur", "change"]
        },
        {
          max: 32,
          message: $t("commons.lengthTips",{ length: 32 })
        },
      ]
    },
    {
      label: $t("passport.portalarticlecategory.sort"),
      prop: "sort",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      rules: [
      ]
    },
    {
      label: $t("passport.portalarticlecategory.name"),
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
          message: $t("commons.notNull",[ $t("passport.portalarticlecategory.name") ]),
          trigger: ["blur", "change"]
        },
        {
          max: 64,
          message: $t("commons.lengthTips",{ length: 64 })
        },
      ]
    },
    {
      label: $t("passport.portalarticlecategory.type"),
      prop: "type",
      overHidden: true,
      sortable: true,
      search: true,
      type: "select",
      dicUrl: "/upms/dict/type/article_type",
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
          required: true,
          message: $t("commons.notNull",[ $t("passport.portalarticlecategory.type") ]),
          trigger: ["blur", "change"]
        },
        {
          max: 32,
          message: $t("commons.lengthTips",{ length: 32 })
        },
      ]
    },
    {
      label: $t("passport.portalarticlecategory.source1"),
      prop: "source1",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 64,
      showWordLimit: true,
      rules: [
        {
          max: 64,
          message: $t("commons.lengthTips",{ length: 64 })
        },
      ]
    },
    {
      label: $t("passport.portalarticlecategory.source2"),
      prop: "source2",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 64,
      showWordLimit: true,
      rules: [
        {
          max: 64,
          message: $t("commons.lengthTips",{ length: 64 })
        },
      ]
    },
    {
      label: $t("passport.portalarticlecategory.createId"),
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
          message: $t("commons.lengthTips",{ length: 32 })
        },
      ]
    },
    {
      label: $t("passport.portalarticlecategory.updateId"),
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
          message: $t("commons.lengthTips",{ length: 32 })
        },
      ]
    },
    {
      label: $t("passport.portalarticlecategory.createTime"),
      prop: "createTime",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      viewDisabled: true,
      hide: true,
      rules: [
      ]
    },
    {
      label: $t("passport.portalarticlecategory.updateTime"),
      prop: "updateTime",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      viewDisabled: true,
      hide: true,
      rules: [
      ]
    },
  ]
}
