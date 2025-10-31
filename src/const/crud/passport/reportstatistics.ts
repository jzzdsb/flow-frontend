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
  editBtn: false, // 禁用编辑按钮
  delBtn: false, // 禁用删除按钮
  addBtn: false, // 禁用新增按钮
  copyBtn: false,
  filterBtn: true,
  labelWidth: 160,
  searchLabelWidth: "auto",
  column: [
    {
      label: $t("passport.reportstatistics.id"),
      prop: "id",
      overHidden: true,
      sortable: true,
      hide: true,
      addDisplay: false, // 新增时不显示
      editDisplay: false, // 编辑时不显示
      viewDisplay: false, // 隐藏该列，不在表格中显示
      addDisabled: true,
      editDisabled: true,
      display: false,
      rules: []
    },
    {
      label: $t("passport.reportstatistics.systemName"),
      prop: "systemName",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      type: "select",
      dicUrl: "/passport/reportstatistics/field/system_name",
      props: {
        label: "label",
        value: "value"
      },
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("passport.reportstatistics.systemName")
          ]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("passport.reportstatistics.tableName"),
      prop: "tableName",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      type: "select",
      dicUrl: "/passport/reportstatistics/field/table_name",
      props: {
        label: "label",
        value: "value"
      },
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("passport.reportstatistics.tableName")
          ]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("passport.reportstatistics.reportFields"),
      prop: "reportFields",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("passport.reportstatistics.reportFields")
          ]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("passport.reportstatistics.reportSize"),
      prop: "reportSize",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("passport.reportstatistics.reportSize")
          ]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("passport.reportstatistics.allFields"),
      prop: "allFields",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      rules: []
    },
    {
      label: $t("passport.reportstatistics.allSize"),
      prop: "allSize",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      rules: []
    },
    {
      label: $t("passport.reportstatistics.enterpriseName"),
      prop: "enterpriseName",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      type: "select",
      dicUrl: "/passport/reportstatistics/field/enterprise_name",
      props: {
        label: "label",
        value: "value"
      },
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("passport.reportstatistics.enterpriseName")
          ]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("passport.reportstatistics.reportTime"),
      prop: "reportTime",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      display: false,
      editDisabled: true,
      viewDisabled: false,
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("passport.reportstatistics.reportTime")
          ]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("passport.reportstatistics.reportCount"),
      prop: "reportCount",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("passport.reportstatistics.reportCount")
          ]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("passport.reportstatistics.operationType"),
      prop: "operationType",
      overHidden: true,
      sortable: true,
      type: "select",
      dicUrl: "/upms/dict/type/operation_type",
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
    },
    {
      label: $t("passport.reportstatistics.fieldsRatio"),
      prop: "fieldsRatio",
      overHidden: true,
      sortable: true,
      type: "number",
      precision: 4,
      formatter: (row, column, cellValue) => {
        if (cellValue !== null && cellValue !== undefined) {
          return (cellValue * 100).toFixed(2) + "%";
        }
        return "";
      },
      addDisabled: true,
      editDisabled: true,
      viewDisabled: false,
      hide: false,
      rules: []
    }
  ]
};
