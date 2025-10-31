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
      label: $t("crm.investmentagency.id"),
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
      label: $t("crm.investmentagency.agencyName"),
      prop: "agencyName",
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
          message: $t("commons.notNull",[ $t("crm.investmentagency.agencyName") ]),
          trigger: ["blur", "change"]
        },
        {
          max: 255,
          message: $t("commons.lengthTips",{ length: 255 })
        },
      ]
    },
    {
      label: $t("crm.investmentagency.address"),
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
          message: $t("commons.lengthTips",{ length: 500 })
        },
      ]
    },
    {
      label: $t("crm.investmentagency.contactPerson"),
      prop: "contactPerson",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 100,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull",[ $t("crm.investmentagency.contactPerson") ]),
          trigger: ["blur", "change"]
        },
        {
          max: 100,
          message: $t("commons.lengthTips",{ length: 100 })
        },
      ]
    },
    {
      label: $t("crm.investmentagency.contactPhone"),
      prop: "contactPhone",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 20,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.investmentagency.contactPhone")]),
          trigger: ["blur", "change"]
        },
        {
          pattern: /^1[3-9]\d{9}$/,
          message: "请输入正确的手机号格式",
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.investmentagency.contactEmail"),
      prop: "contactEmail",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 100,
      showWordLimit: true,
      rules: [
        {
          max: 100,
          message: $t("commons.lengthTips",{ length: 100 })
        },
      ]
    },
    {
      label: $t("crm.investmentagency.status"),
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
          message: $t("commons.notNull",[ $t("crm.investmentagency.status") ]),
          trigger: ["blur", "change"]
        },
        {
          max: 10,
          message: $t("commons.lengthTips",{ length: 10 })
        },
      ]
    },
    {
      label: $t("crm.investmentagency.remark"),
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
          message: $t("commons.lengthTips",{ length: 65535 })
        },
      ]
    },
    {
      label: $t("crm.investmentagency.creatorId"),
      prop: "creatorId",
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
      label: $t("crm.investmentagency.createTime"),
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
      label: $t("crm.investmentagency.updaterId"),
      prop: "updaterId",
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
      label: $t("crm.investmentagency.updateTime"),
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
