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
  // 添加自定义按钮配置
  menuBtn: true,
  menuWidth: 200,
  column: [
    {
      label: $t("crm.projectbidding.id"),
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
      label: $t("crm.projectbidding.purchaserName"),
      prop: "purchaserName",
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
          message: $t("commons.notNull", [$t("crm.projectbidding.purchaserName")]),
          trigger: ["blur", "change"]
        },
        {
          max: 200,
          message: $t("commons.lengthTips", { length: 200 })
        },
      ]
    },
    {
      label: $t("crm.projectbidding.projectName"),
      prop: "projectName",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 300,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.projectbidding.projectName")]),
          trigger: ["blur", "change"]
        },
        {
          max: 300,
          message: $t("commons.lengthTips", { length: 300 })
        },
      ]
    }, {
      label: $t("crm.projectbidding.hasOpportunity"),
      prop: "hasOpportunity",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      type: "select",
      dicUrl: "/upms/dict/type/yes_no",
      props: {
        label: "label",
        value: "value"
      },
      // 使用control属性实现联动控制
      control: (val, form) => {
        console.log(val)
        if (val === "1") {
          return {
            opportunityId: {
              display: true,
              required: true,
              placeholder: "请输入关联商机ID（必填）"
            }
          };
        } else {
          return {
            opportunityId: {
              display: false,
              required: false,
              placeholder: "请输入关联商机ID"
            }
          };
        }
      },
      rules: [
        {
          required: true,
          message: "请选择是否有关联商机",
          trigger: ["blur", "change"]
        }
      ]
    }, {
      label: $t("crm.projectbidding.opportunityId"),
      prop: "opportunityId",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 32,
      showWordLimit: true,
      type: "select",
      dicUrl: "/crm/opportunityinfo/list",
      props: {
        label: "opportunityName",
        value: "id"
      },
      // 移除display属性，改用cascader联动
      rules: [
        {
          validator: (rule, value, callback, source) => {
            // 通过source参数获取完整表单数据
            const hasOpportunity = source && source.hasOpportunity;

            if (hasOpportunity === "1") {
              if (!value || value.trim() === "") {
                callback(new Error("选择有关联商机时，关联商机ID为必填项"));
              } else if (value.length > 32) {
                callback(new Error($t("commons.lengthTips", { length: 32 })));
              } else {
                callback();
              }
            } else {
              if (value && value.length > 32) {
                callback(new Error($t("commons.lengthTips", { length: 32 })));
              } else {
                callback();
              }
            }
          },
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.projectbidding.contractId"),
      prop: "contractId",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 32,
      showWordLimit: true,
      type: "select",
      dicUrl: "/crm/contractinfo/list",
      props: {
        label: "contractName",
        value: "id"
      },
      rules: [
      ]
    },
    {
      label: $t("crm.projectbidding.bidItemName"),
      prop: "bidItemName",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 300,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.projectbidding.bidItemName")]),
          trigger: ["blur", "change"]
        },
        {
          max: 300,
          message: $t("commons.lengthTips", { length: 300 })
        },
      ]
    }, {
      label: $t("crm.projectbidding.bidManagerId"),
      prop: "bidManagerId",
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
    }, {
      label: $t("crm.projectbidding.bidManager"),
      prop: "bidManager",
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
          message: $t("commons.notNull", [$t("crm.projectbidding.bidManager")]),
          trigger: ["blur", "change"]
        },
        {
          max: 100,
          message: $t("commons.lengthTips", { length: 100 })
        },
      ]
    },
    {
      label: $t("crm.projectbidding.customerManager"),
      prop: "customerManager",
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
          message: $t("commons.notNull", [$t("crm.projectbidding.customerManager")]),
          trigger: ["blur", "change"]
        },
        {
          max: 100,
          message: $t("commons.lengthTips", { length: 100 })
        },
      ]
    },
    {
      label: $t("crm.projectbidding.bidDepartment"),
      prop: "bidDepartment",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 300,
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
          message: $t("commons.notNull", [$t("crm.projectbidding.bidDepartment")]),
          trigger: ["blur", "change"]
        },
        {
          max: 300,
          message: $t("commons.lengthTips", { length: 300 })
        },
      ]
    },
    {
      label: $t("crm.projectbidding.procurementMethod"),
      prop: "procurementMethod",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 50,
      type: "select",
      dicUrl: "/upms/dict/type/procurement_method",
      props: {
        label: "label",
        value: "value"
      },
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.projectbidding.procurementMethod")]),
          trigger: ["blur", "change"]
        },
        {
          max: 50,
          message: $t("commons.lengthTips", { length: 50 })
        },
      ]
    },
    {
      label: $t("crm.projectbidding.tenderSaleStartTime"),
      prop: "tenderSaleStartTime",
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
          message: $t("commons.notNull", [$t("crm.projectbidding.tenderSaleStartTime")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.projectbidding.tenderSaleEndTime"),
      prop: "tenderSaleEndTime",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      type: "date",
      format: "YYYY-MM-DD",
      valueFormat: "YYYY-MM-DD HH:mm:ss",
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.projectbidding.tenderSaleEndTime")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.projectbidding.bidOpeningTime"),
      prop: "bidOpeningTime",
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
          message: $t("commons.notNull", [$t("crm.projectbidding.bidOpeningTime")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.projectbidding.procurementLimitPrice"),
      prop: "procurementLimitPrice",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      type: "number",
      precision: 2,
      step: 0.01,
      viewDisabled: false,
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.projectbidding.procurementLimitPrice")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.projectbidding.bidPrice"),
      prop: "bidPrice",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      type: "number",
      precision: 2,
      step: 0.01,
      viewDisabled: false,
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.projectbidding.bidPrice")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.projectbidding.winningPrice"),
      prop: "winningPrice",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      type: "number",
      precision: 2,
      step: 0.01,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.projectbidding.winningPrice")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.projectbidding.winningUnit"),
      prop: "winningUnit",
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
          message: $t("commons.notNull", [$t("crm.projectbidding.winningUnit")]),
          trigger: ["blur", "change"]
        },
        {
          max: 200,
          message: $t("commons.lengthTips", { length: 200 })
        },
      ]
    },
    {
      label: $t("crm.projectbidding.winningDiscount"),
      prop: "winningDiscount",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      type: "number",
      precision: 2,
      step: 0.01,
      viewDisabled: false,
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.projectbidding.winningDiscount")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.projectbidding.winningServiceFee"),
      prop: "winningServiceFee",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      type: "number",
      precision: 2,
      step: 0.01,
      hide: false,
      rules: [
      ]
    },
    {
      label: $t("crm.projectbidding.tenderFee"),
      prop: "tenderFee",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      type: "number",
      precision: 2,
      step: 0.01,
      hide: false,
      rules: [
      ]
    },
    {
      label: $t("crm.projectbidding.winningNoticeTime"),
      prop: "winningNoticeTime",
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
      ]
    },
    {
      label: $t("crm.projectbidding.bidStatus"),
      prop: "bidStatus",
      overHidden: true,
      sortable: true,
      search: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 50,
      type: "select",
      dicUrl: "/upms/dict/type/bid_status",
      props: {
        label: "label",
        value: "value"
      },
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.projectbidding.bidStatus")]),
          trigger: ["blur", "change"]
        },
        {
          max: 50,
          message: $t("commons.lengthTips", { length: 50 })
        },
      ]
    },
    {
      label: $t("crm.projectbidding.agencyOrganization"),
      prop: "agencyOrganization",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 200,
      type: "textarea",
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.projectbidding.agencyOrganization")]),
          trigger: ["blur", "change"]
        },
        {
          max: 200,
          message: $t("commons.lengthTips", { length: 200 })
        },
      ]
    },
    {
      label: $t("crm.projectbidding.remark"),
      prop: "remark",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 65535,
      type: "textarea",
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.projectbidding.remark")]),
          trigger: ["blur", "change"]
        },
        {
          max: 65535,
          message: $t("commons.lengthTips", { length: 65535 })
        },
      ]
    },
    {
      label: $t("crm.projectbidding.bidAttachments"),
      prop: "bidAttachments",
      slot: true,  // 使用自定义插槽
      type: "array",
      span: 24,
      fileText: "投标附件上传",
      loadText: "文件上传中，请稍等",
      action: "/upms/attachFiles/upload",
      hide: false,  // 在表格中显示
      width: 200,   // 设置列宽
      overHidden: true, // 超出隐藏
      multiple: true,
      limit: 20,
      showFileList: true,
      fileSize: 100,
      tip: "已完成投标的上传投标文件过程资料，单个文件不超过10MB",
      data: {
        dir: "projectbidding/attachments/",
        systemName: "crm",
        type: "4",
        description: "项目投标附件"
      },
      propsHttp: {
        res: "data"
      },
      rules: []
    }
  ]
}
