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
      label: $t("crm.companyinfo.id"),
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
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.companyinfo.id")]),
          trigger: ["blur", "change"]
        },
      ]
    },
    {
      label: $t("crm.companyinfo.companyName"),
      prop: "companyName",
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
          message: $t("commons.notNull", [$t("crm.companyinfo.companyName")]),
          trigger: ["blur", "change"]
        },
        {
          max: 255,
          message: $t("commons.lengthTips", { length: 255 })
        },
      ]
    },
    {
      label: $t("crm.companyinfo.industry"),
      prop: "industry",
      overHidden: true,
      sortable: true,
      search: true,
      type: "tree",
      dicUrl: "/upms/tree/type/company_type",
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
          max: 100,
          message: $t("commons.lengthTips", { length: 100 })
        },
      ]
    },
    {
      label: $t("crm.companyinfo.address"),
      prop: "address",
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
        },
      ]
    },
    {
      label: $t("crm.companyinfo.remark"),
      prop: "remark",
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
      label: $t("crm.companyinfo.creatorId"),
      prop: "creatorId",
      overHidden: true,
      sortable: true,
      addDisplay: false,   // 新增时不显示
      editDisplay: false,  // 编辑时不显示
      viewDisplay: false, // 隐藏该列，不在表格中显示
      addDisabled: true,
      editDisabled: true,
      viewDisabled: true,
      hide: true,
      rules: [
      ]
    },
    {
      label: $t("crm.companyinfo.createTime"),
      prop: "createTime",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      viewDisabled: false,
      hide: false,
      rules: [
      ]
    },
    {
      label: $t("crm.companyinfo.updaterId"),
      prop: "updaterId",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      viewDisabled: true,
      hide: true,
      addDisplay: false,   // 新增时不显示
      editDisplay: false,  // 编辑时不显示
      viewDisplay: false, // 隐藏该列，不在表格中显示
      rules: [
      ]
    },
    {
      label: $t("crm.companyinfo.updateTime"),
      prop: "updateTime",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      viewDisabled: false,
      hide: false,
      rules: [
      ]
    },
  ]
}
