import { h } from "vue";
import { ElTag } from "element-plus";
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
      label: $t("crm.customervisittracking.id"),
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
      label: $t("crm.customervisittracking.companyId"),
      prop: "companyId",
      overHidden: true,
      sortable: true,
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
          message: $t("commons.notNull", [
            $t("crm.customervisittracking.companyId")
          ]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.customervisittracking.customerId"),
      prop: "customerId",
      overHidden: true,
      sortable: true,
      type: "select",
      dicUrl: "/crm/customerinfo/list/{{key}}", // 使用 {{key}} 占位符接收 companyId
      cascader: ["contactId"], // 添加级联配置
      placeholder: "请先选择客户公司",
      props: {
        label: "customerName", // 根据实际字段名调整
        value: "id"
      },
      // 添加 formatter 函数处理表格显示
      formatter: (row, cellValue) => {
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
          message: $t("commons.notNull", [
            $t("crm.customervisittracking.customerId")
          ]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.customervisittracking.feedbackContent"),
      prop: "feedbackContent",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      type: "textarea",
      showWordLimit: true,
      rules: []
    },
    {
      label: $t("crm.customervisittracking.status"),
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
      render: ({ row }) => {
        const status = row?.status;
        if (status === undefined || status === null || status === "") {
          return h(ElTag, { type: "info", size: "small" }, () => "未知");
        }
        let tagType: "success" | "primary" | "warning" | "info" | "danger" = "info";
        let statusText = String(status);
        switch (String(status)) {
          case "0":
          case "待执行":
            tagType = "info";
            statusText = "待执行";
            break;
          case "1":
          case "执行中":
            tagType = "warning";
            statusText = "执行中";
            break;
          case "2":
          case "已完成":
            tagType = "success";
            statusText = "已完成";
            break;
          case "3":
          case "已取消":
            tagType = "info";
            statusText = "已取消";
            break;
          default:
            tagType = "primary";
            statusText = String(status);
        }
        return h(ElTag, { type: tagType, size: "small" }, () => statusText);
      },
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("crm.customervisittracking.status")
          ]),
          trigger: ["blur", "change"]
        },
        {
          max: 32,
          message: $t("commons.lengthTips", { length: 32 })
        }
      ]
    },
    {
      label: $t("crm.customervisittracking.contactPosition"),
      prop: "contactPosition",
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
          message: $t("commons.lengthTips", { length: 100 })
        }
      ]
    },
    {
      label: $t("crm.customervisittracking.contactPhone"),
      prop: "contactPhone",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 50,
      showWordLimit: true,
      rules: [
        {
          pattern: /^((0\d{2,3}-\d{7,8})|(1[3-9]\d{9}))$/,
          message: "请输入正确的手机号或固话",
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("crm.customervisittracking.customerLevel"),
      prop: "customerLevel",
      overHidden: true,
      sortable: true,
      search: true,
      type: "select",
      dicUrl: "/upms/dict/type/customer_level",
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
          max: 50,
          message: $t("commons.lengthTips", { length: 50 })
        }
      ]
    },
    {
      label: $t("crm.customervisittracking.visitTime"),
      prop: "visitTime",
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
          message: $t("commons.notNull", [
            $t("crm.customervisittracking.visitTime")
          ]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.customervisittracking.businessInvolved"),
      prop: "businessInvolved",
      overHidden: true,
      sortable: true,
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
      label: $t("crm.customervisittracking.departmentInvolved"),
      prop: "departmentInvolved",
      overHidden: true,
      sortable: true,
      type: "select",
      button: true,
      dicUrl: "/upms/organ/list?type=4",
      props: {
        label: "name",
        value: "id"
      },
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 200,
      showWordLimit: true,
      rules: [
        {
          max: 200,
          message: $t("commons.lengthTips", { length: 200 })
        }
      ]
    },
    {
      label: $t("crm.customervisittracking.visitStaff"),
      prop: "visitStaff",
      overHidden: true,
      sortable: true,
      type: "tree",
      button: true,
      dicUrl: "/upms/user/tree",
      parent: false,
      props: {
        label: "username",
        value: "id",
        children: "children" // 添加子节点属性
      },
      // 树形选择器相关配置
      nodeKey: "id",
      checkStrictly: true, // 父子节点不关联
      showCheckbox: false, // 不显示复选框
      expandOnClickNode: false, // 点击节点时不展开
      filterable: true,
      viewDisabled: false,
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("crm.customervisittracking.visitStaff")
          ]),
          trigger: ["blur", "change"]
        },
        {
          max: 200,
          message: $t("commons.lengthTips", { length: 200 })
        }
      ]
    },
    {
      label: $t("crm.customervisittracking.trackingSituation"),
      prop: "trackingSituation",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 500,
      type: "textarea",
      showWordLimit: true,
      rules: []
    },
    {
      label: $t("crm.customervisittracking.closedLoop"),
      prop: "closedLoop",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 50,
      type: "select",
      dicUrl: "/upms/dict/type/yes_no",
      props: {
        label: "label",
        value: "value"
      },
      showWordLimit: true,
      rules: []
    },
    {
      label: $t("crm.customervisittracking.creatorId"),
      prop: "creatorId",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      viewDisabled: true,
      addDisplay: false, // 新增时不显示
      editDisplay: false, // 编辑时不显示
      viewDisplay: false, // 隐藏该列，不在表格中显示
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
      label: $t("crm.customervisittracking.createTime"),
      prop: "createTime",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      viewDisabled: false,
      hide: false,
      rules: []
    },
    {
      label: $t("crm.customervisittracking.updaterId"),
      prop: "updaterId",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      addDisplay: false, // 新增时不显示
      editDisplay: false, // 编辑时不显示
      viewDisplay: false, // 隐藏该列，不在表格中显示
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
      label: $t("crm.customervisittracking.updateTime"),
      prop: "updateTime",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      viewDisabled: false,
      hide: false,
      rules: []
    }
  ]
};
