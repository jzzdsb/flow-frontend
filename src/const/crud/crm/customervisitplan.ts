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
      label: $t("crm.customervisitplan.id"),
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
      label: $t("crm.customervisitplan.planCode"),
      prop: "planCode",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 50,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.customervisitplan.planCode")]),
          trigger: ["blur", "change"]
        },
        {
          max: 50,
          message: $t("commons.lengthTips", { length: 50 })
        },
      ]
    },
    {
      label: $t("crm.customervisitplan.planName"),
      prop: "planName",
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
          message: $t("commons.notNull", [$t("crm.customervisitplan.planName")]),
          trigger: ["blur", "change"]
        },
        {
          max: 100,
          message: $t("commons.lengthTips", { length: 100 })
        },
      ]
    },
    {
      label: $t("crm.customervisitplan.companyId"),
      prop: "companyId",
      overHidden: true,
      sortable: true,
      search: true,
      type: "select",
      dicUrl: "/crm/companyinfo/list",
      cascader: ["customerId"], // 添加级联配置
      props: {
        label: "companyName",
        value: "id"
      },
      filterable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.customervisitplan.companyId")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.customervisitplan.customerId"),
      prop: "customerId",
      overHidden: true,
      sortable: true,
      search: true,
      type: "select",
      dicUrl: "/crm/customerinfo/list/{{key}}", // 使用 {{key}} 占位符接收 companyId
      props: {
        label: "customerName", // 根据实际字段名调整
        value: "id"
      },
      // 添加 formatter 函数处理表格显示
      formatter: (row, cellValue, valueText, column) => {
        // 优先使用接口返回的 customerName
        if (row.customerName) {
          return row.customerName;
        }
        // 如果没有 customerName，尝试从字典数据中获取
        // 这里需要根据实际的字典存储机制来实现
        return cellValue; // 兜底显示原始值
      },
      filterable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.customervisitplan.customerId")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.customervisitplan.visitType"),
      prop: "visitType",
      overHidden: true,
      sortable: true,
      search: true,
      type: "select",
      dicUrl: "/upms/dict/type/visit_type",
      props: {
        label: "label",
        value: "value"
      },
      filterable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 20,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.customervisitplan.visitType")]),
          trigger: ["blur", "change"]
        },
        {
          max: 20,
          message: $t("commons.lengthTips", { length: 20 })
        },
      ]
    },
    {
      label: $t("crm.customervisitplan.visitPurpose"),
      prop: "visitPurpose",
      overHidden: true,
      sortable: true,
      type: "select",
      dicUrl: "/upms/dict/type/visit_purpose",
      props: {
        label: "label",
        value: "value"
      },
      filterable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 50,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.customervisitplan.visitPurpose")]),
          trigger: ["blur", "change"]
        },
        {
          max: 50,
          message: $t("commons.lengthTips", { length: 50 })
        },
      ]
    },
    {
      label: $t("crm.customervisitplan.plannedDate"),
      prop: "plannedDate",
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
          message: $t("commons.notNull", [$t("crm.customervisitplan.plannedDate")]),
          trigger: ["blur", "change"]
        },
      ]
    },
    {
      label: $t("crm.customervisitplan.ownerUserId"),
      prop: "ownerUserId",
      overHidden: true,
      sortable: true,
      search: true,
      type: "tree",  // 改为树形选择器
      dicUrl: "/upms/user/tree",
      parent: false,
      props: {
        label: "username",
        value: "id",
        children: "children"  // 添加子节点属性
      },
      // 树形选择器相关配置
      nodeKey: "id",
      checkStrictly: true,  // 父子节点不关联
      showCheckbox: false,  // 不显示复选框
      expandOnClickNode: false,  // 点击节点时不展开
      filterable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.customervisitplan.ownerUserId")]),
          trigger: ["blur", "change"]
        },
        {
          max: 32,
          message: $t("commons.lengthTips", { length: 32 })
        },
      ]
    },
    {
      label: $t("crm.customervisitplan.priorityLevel"),
      prop: "priorityLevel",
      overHidden: true,
      sortable: true,
      search: true,
      type: "select",
      dicUrl: "/upms/dict/type/priority_level",
      props: {
        label: "label",
        value: "value"
      },
      filterable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 20,
      showWordLimit: true,
      rules: [
        {
          max: 20,
          message: $t("commons.lengthTips", { length: 20 })
        },
      ]
    },
    {
      label: $t("crm.customervisitplan.status"),
      prop: "status",
      overHidden: true,
      sortable: true,
      search: true,
      type: "select",
      dicUrl: "/upms/dict/type/visit_status",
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
        },
      ]
    },
    {
      label: $t("crm.customervisitplan.description"),
      prop: "description",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      type: "textarea",
      showWordLimit: true,
      rules: [
      ]
    },
    {
      label: $t("crm.customervisitplan.creatorId"),
      prop: "creatorId",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      viewDisabled: true,
      addDisplay: false,   // 新增时不显示
      editDisplay: false,  // 编辑时不显示
      viewDisplay: false, // 隐藏该列，不在表格中显示
      hide: true,
      maxlength: 32,
      showWordLimit: true,
      rules: [
        {
          max: 32,
          message: $t("commons.lengthTips", { length: 32 })
        },
      ]
    },
    {
      label: $t("crm.customervisitplan.createTime"),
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
      label: $t("crm.customervisitplan.updateTime"),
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
    {
      label: $t("crm.customervisitplan.remark"),
      prop: "remark",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      showWordLimit: true,
      rules: [
      ]
    },
  ]
}
