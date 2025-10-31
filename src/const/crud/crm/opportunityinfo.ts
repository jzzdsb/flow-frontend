import { h } from "vue";
import { ElTag } from "element-plus";
import { useI18n } from "@/locales/setupI18n";
const { $t } = useI18n();
export const tableOption = {
  dialogDrag: true,
  dialogFullscreen: true,
  dialogMenuPosition: "right",
  // 追加：弹窗交互控制属性（用于业务场景在详情直开时禁用关闭入口与遮罩点击关闭）
  dialogCloseBtn: true, // 是否显示右上角关闭按钮（el-dialog: show-close）
  dialogEscape: true, // 是否允许 ESC 关闭（el-dialog: close-on-press-escape）
  closeOnClickModal: true, // 是否允许点击遮罩层关闭（el-dialog: close-on-click-modal）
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
  editBtn: false,
  delBtn: false,
  copyBtn: false,
  filterBtn: true,
  labelWidth: 160,
  searchLabelWidth: "auto",
  // 添加固定高度配置
  height: 460, // 设置表格固定高度为600px
  maxHeight: 460, // 设置最大高度为600px
  calcHeight: 0, // 禁用动态高度计算
  // 添加自定义按钮配置
  menuBtn: true,
  menuWidth: 250, // 增加操作列宽度以容纳跟进按钮
  column: [
    {
      label: $t("crm.opportunityinfo.id"),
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
    }, {
      label: $t("crm.opportunityinfo.processStatus"),
      prop: "processStatus",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisplay: false, // 新增时不显示
      editDisplay: false, // 编辑时不显示
      viewDisabled: false,
      hide: false,
      maxlength: 50,
      showWordLimit: true,
      type: "select",
      dicUrl: "/upms/dict/type/flowable_status",
      props: {
        label: "label",
        value: "value"
      },
      render: ({ row }) => {
        const status = row?.processStatus;
        if (!status) return h(ElTag, { type: "info" }, () => "未知");

        // 根据不同的审批状态显示不同颜色
        let tagType: "success" | "primary" | "warning" | "info" | "danger" = "info";
        let statusText = status;

        switch (String(status)) {
          case "0":
          case "DRAFT":
          case "草稿":
            tagType = "info";
            statusText = "草稿";
            break;
          case "1":
          case "ACTIVE":
          case "审批中":
            tagType = "warning";
            statusText = "审批中";
            break;
          case "2":
          case "COMPLETED":
          case "已通过":
            tagType = "success";
            statusText = "已通过";
            break;
          case "3":
          case "TERMINATED":
          case "已拒绝":
            tagType = "danger";
            statusText = "已拒绝";
            break;
          case "4":
          case "SUSPENDED":
          case "已撤销":
            tagType = "info";
            statusText = "已撤销";
            break;
          default:
            tagType = "primary";
            statusText = status;
        }

        return h(ElTag, { type: tagType, size: "small" }, () => statusText);
      },
      rules: [
      ]
    },
    {
      label: $t("crm.opportunityinfo.opportunityCode"),
      prop: "opportunityCode",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: true, // 新增时禁用编辑，因为是自动生成
      editDisabled: true, // 编辑时禁用编辑，保持编号不变
      viewDisabled: false,
      hide: false,
      maxlength: 50,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("crm.opportunityinfo.opportunityCode")
          ]),
          trigger: ["blur", "change"]
        },
        {
          max: 50,
          message: $t("commons.lengthTips", { length: 50 })
        }
      ]
    },
    {
      label: $t("crm.opportunityinfo.reportingDepartment"),
      prop: "reportingDepartment",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 100,
      showWordLimit: true,
      type: "select",
      dicUrl: "/upms/organ/list?type=4",
      props: {
        label: "name",
        value: "id"
      },
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("crm.opportunityinfo.reportingDepartment")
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
      label: $t("crm.opportunityinfo.reporterId"),
      prop: "reporterId",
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
      label: $t("crm.opportunityinfo.companyId"),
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
      label: $t("crm.opportunityinfo.reporterName"),
      prop: "reporterName",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: true,
      editDisabled: true,
      viewDisabled: false,
      hide: false,
      maxlength: 100,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("crm.opportunityinfo.reporterName")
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
      label: $t("crm.opportunityinfo.opportunityName"),
      prop: "opportunityName",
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
          message: $t("commons.notNull", [
            $t("crm.opportunityinfo.opportunityName")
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
      label: $t("crm.opportunityinfo.opportunityAmount"),
      prop: "opportunityAmount",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      type: "number",
      precision: 2,
      step: 0.01,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("crm.opportunityinfo.opportunityAmount")
          ]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.opportunityinfo.projectType"),
      prop: "projectType",
      overHidden: true,
      sortable: true,
      search: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      type: "select",
      dicUrl: "/upms/dict/type/project_type",
      props: {
        label: "label",
        value: "value"
      },
      maxlength: 50,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("crm.opportunityinfo.projectType")
          ]),
          trigger: ["blur", "change"]
        },
        {
          max: 50,
          message: $t("commons.lengthTips", { length: 50 })
        }
      ]
    },
    {
      label: $t("crm.opportunityinfo.fundingSource"),
      prop: "fundingSource",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 50,
      type: "select",
      dicUrl: "/upms/dict/type/funding_source",
      props: {
        label: "label",
        value: "value"
      },
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("crm.opportunityinfo.fundingSource")
          ]),
          trigger: ["blur", "change"]
        },
        {
          max: 50,
          message: $t("commons.lengthTips", { length: 50 })
        }
      ]
    },
    {
      label: $t("crm.opportunityinfo.customerManager"),
      prop: "customerManager",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 100,
      showWordLimit: true,
      type: "tree", // 改为树形选择器
      dicUrl: "/upms/user/tree",
      parent: false,
      props: {
        label: "username",
        value: "id",
        children: "children" // 添加子节点属性
      },
      // 树形选择器相关配置
      nodeKey: "id",
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("crm.opportunityinfo.customerManager")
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
      label: $t("crm.opportunityinfo.projectProgress"),
      prop: "projectProgress",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 50,
      showWordLimit: true,
      type: "select",
      dicUrl: "/upms/dict/type/project_progress",
      props: {
        label: "label",
        value: "value"
      },
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("crm.opportunityinfo.projectProgress")
          ]),
          trigger: ["blur", "change"]
        },
        {
          max: 50,
          message: $t("commons.lengthTips", { length: 50 })
        }
      ]
    },
    {
      label: $t("crm.opportunityinfo.followSituation"),
      prop: "followSituation",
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
        }
      ]
    },
    {
      label: $t("crm.opportunityinfo.mainCompetitors"),
      prop: "mainCompetitors",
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
        }
      ]
    },
    {
      label: $t("crm.opportunityinfo.opportunityLevel"),
      prop: "opportunityLevel",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 50,
      type: "select",
      dicUrl: "/upms/dict/type/opportunity_level",
      props: {
        label: "label",
        value: "value"
      },
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("crm.opportunityinfo.opportunityLevel")
          ]),
          trigger: ["blur", "change"]
        },
        {
          max: 50,
          message: $t("commons.lengthTips", { length: 50 })
        }
      ]
    },
    {
      label: $t("crm.opportunityinfo.isKeyProject"),
      prop: "isKeyProject",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 10,
      showWordLimit: true,
      type: "select",
      dicUrl: "/upms/dict/type/yes_no",
      props: {
        label: "label",
        value: "value"
      },
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("crm.opportunityinfo.isKeyProject")
          ]),
          trigger: ["blur", "change"]
        },
        {
          max: 10,
          message: $t("commons.lengthTips", { length: 10 })
        }
      ]
    },
    {
      label: $t("crm.opportunityinfo.workMeasures"),
      prop: "workMeasures",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      type: "textarea",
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
      label: $t("crm.opportunityinfo.groupSupportItems"),
      prop: "groupSupportItems",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 65535,
      type: "textarea",
      showWordLimit: true,
      rules: [
        {
          max: 65535,
          message: $t("commons.lengthTips", { length: 65535 })
        }
      ]
    },
    {
      label: $t("crm.opportunityinfo.remark"),
      prop: "remark",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      type: "textarea",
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
      label: $t("crm.opportunityinfo.opportunityIntroduction"),
      prop: "opportunityIntroduction",
      overHidden: true,
      hide: true,
      type: "textarea",
      minRows: 4,
      span: 12
    },
    {
      label: $t("crm.opportunityinfo.competitorDescription"),
      prop: "competitorDescription",
      overHidden: true,
      hide: true,
      type: "textarea",
      minRows: 4
    },
    {
      label: $t("crm.opportunityinfo.productDetails"),
      prop: "productDetails",
      overHidden: true,
      hide: true
    }
  ]
};

export const followUpBtnOption = {
  label: "跟进",
  type: "primary",
  size: "small",
  icon: "el-icon-chat-line-round"
};

export const approvalDetailBtnOption = {
  label: "审批详情",
  type: "info",
  size: "small",
  icon: "el-icon-document"
};
