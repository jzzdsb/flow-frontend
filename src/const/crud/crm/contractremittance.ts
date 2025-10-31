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
  labelWidth: 160,
  searchLabelWidth: "auto",
  // 添加固定高度配置
  height: 460, // 设置表格固定高度为600px
  maxHeight: 460, // 设置最大高度为600px
  calcHeight: 0, // 禁用动态高度计算
  column: [
    {
      label: $t("crm.contractremittance.id"),
      prop: "id",
      overHidden: true,
      sortable: true,
      hide: true,
      addDisplay: false,   // 新增时不显示
      editDisplay: false,  // 编辑时不显示
      viewDisplay: false, // 隐藏该列，不在表格中显示
      addDisabled: true,
      editDisabled: true,
      display: false,
      rules: [
      ]
    },
    {
      label: $t("crm.contractremittance.contractId"),
      prop: "contractId",
      overHidden: true,
      sortable: true,
      search: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      filterable: true,
      type: "select",
      dicUrl: "/crm/contractinfo/list",
      props: {
        label: "contractName",
        value: "id"
      },
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.contractremittance.contractId")]),
          trigger: ["blur", "change"]
        },
      ]
    }, {
      label: $t("crm.contractremittance.paymentStage"),
      prop: "paymentStage",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      type: "select",
      dicData: [
        {
          label: "付款阶段1",
          value: "付款阶段1"
        },
        {
          label: "付款阶段2",
          value: "付款阶段2"
        },
        {
          label: "付款阶段3",
          value: "付款阶段3"
        },
        {
          label: "付款阶段4",
          value: "付款阶段4"
        },
        {
          label: "付款阶段5",
          value: "付款阶段5"
        }
      ],
      filterable: true,
      search: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.contractremittance.paymentStage")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.contractremittance.remittanceAmount"),
      prop: "remittanceAmount",
      overHidden: true,
      sortable: true,
      type: "number",
      precision: 2,
      step: 0.01,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.contractremittance.remittanceAmount")]),
          trigger: ["blur", "change"]
        }, {
          validator: (rule, value, callback) => {
            if (value !== undefined && value !== null && value !== '') {
              const numValue = Number(value);
              if (isNaN(numValue)) {
                callback(new Error('请输入有效的数值'));
              } else if (numValue < 0) {
                callback(new Error('不能为负数')); // 修正错误信息
              } else {
                callback();
              }
            } else {
              callback();
            }
          },
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.contractremittance.remittanceDate"),
      prop: "remittanceDate",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      type: "date",
      format: "YYYY-MM-DD",
      valueFormat: "YYYY-MM-DD HH:mm:ss",
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.contractremittance.remittanceDate")]),
          trigger: ["blur", "change"]
        },
      ]
    },
    {
      label: $t("crm.contractremittance.remark"),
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
    }
  ]
}
