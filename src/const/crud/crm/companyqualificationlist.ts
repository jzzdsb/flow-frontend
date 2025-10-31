import { useI18n } from "@/locales/setupI18n";
const { $t } = useI18n();
export const tableOption = {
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
  indexLabel: "序号",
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
  // 添加固定高度配置
  height: 460, // 设置表格固定高度为600px
  maxHeight: 460, // 设置最大高度为600px
  calcHeight: 0, // 禁用动态高度计算
  column: [
    {
      label: $t("crm.companyqualificationlist.id"),
      prop: "id",
      overHidden: true,
      sortable: true,
      hide: true,
      addDisplay: false,   // 新增时不显示
      editDisplay: false,  // 编辑时不显示
      viewDisplay: false, // 隐藏该列，不在表格中显示
      editDisabled: true,
      display: false,
      rules: [
      ]
    },
    {
      label: $t("crm.companyqualificationlist.qualificationName"),
      prop: "qualificationName",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 200,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.companyqualificationlist.qualificationName")]),
          trigger: ["blur", "change"]
        },
        {
          max: 200,
          message: $t("commons.lengthTips", { length: 200 })
        },
      ]
    },
    {
      label: $t("crm.companyqualificationlist.qualificationType"),
      prop: "qualificationType",
      overHidden: true,
      sortable: true,
      search: true,
      type: "select",
      dicUrl: "/upms/dict/type/qualification_type",
      props: {
        label: "label",
        value: "value"
      },
      filterable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 100,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.companyqualificationlist.qualificationType")]),
          trigger: ["blur", "change"]
        },
        {
          max: 100,
          message: $t("commons.lengthTips", { length: 100 })
        },
      ]
    },
    {
      label: $t("crm.companyqualificationlist.issuingAuthority"),
      prop: "issuingAuthority",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 200,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.companyqualificationlist.issuingAuthority")]),
          trigger: ["blur", "change"]
        },
        {
          max: 200,
          message: $t("commons.lengthTips", { length: 200 })
        },
      ]
    },
    {
      label: $t("crm.companyqualificationlist.issueDate"),
      prop: "issueDate",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      type: "date",
      format: "YYYY-MM-DD",
      valueFormat: "YYYY-MM-DD HH:mm:ss",
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.companyqualificationlist.issueDate")]),
          trigger: ["blur", "change"]
        },
      ]
    },
    {
      label: $t("crm.companyqualificationlist.validUntil"),
      prop: "validUntil",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      type: "date",
      format: "YYYY-MM-DD",
      valueFormat: "YYYY-MM-DD HH:mm:ss",
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.companyqualificationlist.validUntil")]),
          trigger: ["blur", "change"]
        },
      ]
    },
    {
      label: $t("crm.companyqualificationlist.remarks"),
      prop: "remarks",
      overHidden: true,
      sortable: true,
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
        },
      ]
    },
    {
      label: $t("crm.companyqualificationlist.status"),
      prop: "status",
      overHidden: true,
      sortable: true,
      search: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 10,
      showWordLimit: true,
      type: "select",
      dicUrl: "/upms/dict/type/info_status",
      props: {
        label: "label",
        value: "value"
      },
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.companyqualificationlist.status")]),
          trigger: ["blur", "change"]
        },
        {
          max: 10,
          message: $t("commons.lengthTips", { length: 10 })
        },
      ]
    },
    {
      label: $t("crm.companyqualificationlist.createTime"),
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
      label: $t("crm.companyqualificationlist.updateTime"),
      prop: "updateTime",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      viewDisabled: true,
      hide: true,
      rules: [
      ]
    }
  ]
}
