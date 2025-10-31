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
  viewBtn: false,
  searchMenuSpan: 6,
  columnSort: true,
  index: true,
  indexLabel: "序号",
  selection: true,
  reserveSelection: true,
  menu: true,
  labelWidth: 170,
  addBtn: false,
  editBtn: false,
  delBtn: false,
  columnBtn: false,
  searchLabelWidth: "auto",
  column: [
    {
      label: $t("passport.alertmessage.id"),
      prop: "id",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      display: false,
      hide: true,
      rules: []
    },
    {
      label: $t("passport.alertmessage.riskType"),
      prop: "riskType",
      overHidden: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      search: true,
      type: "select",
      dicUrl: "/upms/dict/type/warning_category",
      props: {
        label: "label",
        value: "value"
      }
    },
    {
      label: $t("passport.alertmessage.orgId"),
      prop: "orgId",
      span: 12,
      editDisabled: true,
      type: "tree",
      checkStrictly: true,
      filterable: true,
      search: true,
      props: {
        label: "name",
        value: "id"
      },
      defaultExpandAll: true,
      width: 300,
      dicUrl: "/upms/organ/getCurrentOrganIdsInside"
    },
    {
      label: $t("passport.alertmessage.gzOrgId"),
      prop: "gzOrgId",
      overHidden: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      type: "tree",
      dicUrl: "upms/organ/tree",
      props: {
        label: "name",
        value: "parentId"
      }
    },
    {
      label: $t("passport.alertmessage.warningLevel"),
      prop: "warningLevel",
      overHidden: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      search: true,
      type: "select",
      dicUrl: "/upms/dict/type/warning_level",
      props: {
        label: "label",
        value: "value"
      }
    },
    {
      label: $t("passport.alertmessage.riskMatter"),
      prop: "riskMatter",
      overHidden: true,
      search: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      type: "select",
      minRows: 0,
      maxRows: 1000,
      dicUrl: "/upms/dict/type/warning_matter",
      props: {
        label: "label",
        value: "value"
      }
    },
    {
      label: $t("passport.alertmessage.riskContent"),
      prop: "riskContent",
      overHidden: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      type: "textarea",
      minRows: 0,
      maxRows: 1000
    },
    {
      label: $t("passport.alertmessage.warningTime"),
      prop: "warningTime",
      overHidden: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false
    },
    {
      label: $t("passport.alertmessage.warningAnalyse"),
      prop: "warningTime",
      hide: true,
      addDisabled: false,
      editDisabled: false,
      viewDisplay: false
    }
  ]
};
