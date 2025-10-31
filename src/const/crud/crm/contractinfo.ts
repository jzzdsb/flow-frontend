import List from "@/components/material/list.vue";
import { useI18n } from "@/locales/setupI18n";
import { listToTree } from "@/utils/gcbd-tree";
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
      label: $t("crm.contractinfo.id"),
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
      label: $t("crm.contractinfo.contractName"),
      prop: "contractName",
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
          message: $t("commons.notNull", [$t("crm.contractinfo.contractName")]),
          trigger: ["blur", "change"]
        },
        {
          max: 200,
          message: $t("commons.lengthTips", { length: 200 })
        },
      ]
    },
    {
      label: $t("crm.contractinfo.contractNumber"),
      prop: "contractNumber",
      overHidden: true,
      sortable: true,
      search: true, // 已存在：合同编号搜索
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
          message: $t("commons.notNull", [$t("crm.contractinfo.contractNumber")]),
          trigger: ["blur", "change"]
        },
        {
          max: 50,
          message: $t("commons.lengthTips", { length: 50 })
        },
      ]
    },
    {
      label: $t("crm.contractinfo.projectNumber"),
      prop: "projectNumber",
      overHidden: true,
      sortable: true,
      search: true, // 新增：项目编号搜索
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
          message: $t("commons.notNull", [$t("crm.contractinfo.projectNumber")]),
          trigger: ["blur", "change"]
        },
        {
          max: 50,
          message: $t("commons.lengthTips", { length: 50 })
        },
      ]
    },
    {
      label: $t("crm.contractinfo.dept"),
      prop: "dept",
      overHidden: true,
      sortable: true,
      search: true, // 新增：合同所属部门搜索
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 200,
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
          message: $t("commons.notNull", [$t("crm.contractinfo.dept")]),
          trigger: ["blur", "change"]
        },
        {
          max: 200,
          message: $t("commons.lengthTips", { length: 200 })
        },
      ]
    },
    {
      label: $t("crm.contractinfo.contractType"),
      prop: "contractType",
      overHidden: true,
      sortable: true,
      search: true, // 已存在：合同类别搜索
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      type: "select",
      dicUrl: "/upms/dict/type/contract_type",
      props: {
        label: "label",
        value: "value"
      },
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.contractinfo.contractType")]),
          trigger: ["blur", "change"]
        },
        {
          max: 10,
          message: $t("commons.lengthTips", { length: 10 })
        },
      ]
    }, {
      label: $t("crm.contractinfo.hasOpportunity"),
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
      label: $t("crm.contractinfo.opportunityId"),
      prop: "opportunityId",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 32,
      showWordLimit: true,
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
      label: $t("crm.contractinfo.contractAmount"),
      prop: "contractAmount",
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
          message: $t("commons.notNull", [$t("crm.contractinfo.contractAmount")]),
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
      label: $t("crm.contractinfo.customerInfo"),
      prop: "customerInfo",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      // 添加formatter函数来格式化显示
      formatter: (row, column, cellValue) => {
        if (!cellValue || !Array.isArray(cellValue)) {
          return '-';
        }
        return cellValue.map(item => {
          if (item && item.partyType && item.partyName) {
            return `${item.partyType}：${item.partyName}`;
          }
          return '';
        }).filter(item => item).join('、');
      },
      addDisplay: true,    // 新增时显示
      editDisplay: true,   // 编辑时显示
      viewDisplay: true,   // 查看时显示
      span: 24,           // 占满整行
      type: "dynamic",
      children: {
        column: [  // 使用 column 而不是 type: "group" + children
          {
            label: "签约方类型",
            prop: "partyType",
            type: "select",
            dicData: [
              { label: "甲方", value: "甲方" },
              { label: "乙方", value: "乙方" },
              { label: "丙方", value: "丙方" },
              { label: "丁方", value: "丁方" },
              { label: "戊方", value: "戊方" }
            ],
            span: 8,
            rules: [
              {
                required: true,
                message: "请选择签约方类型",
                trigger: ["blur", "change"]
              }
            ]
          },
          {
            label: "签约方名称",
            prop: "partyName",
            type: "input",
            span: 16,
            maxlength: 200,
            showWordLimit: true,
            rules: [
              {
                required: true,
                message: "请输入签约方名称",
                trigger: ["blur", "change"]
              },
              {
                max: 200,
                message: $t("commons.lengthTips", { length: 200 })
              }
            ]
          }
        ]
      },
      addBtn: true,
      delBtn: true,
      minRows: 1,
      value: [
        {
          partyType: "甲方",
          partyName: ""
        }
      ],
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.contractinfo.customerInfo")]),
          trigger: ["blur", "change"]
        },
        {
          validator: (rule, value, callback) => {
            if (!value || !Array.isArray(value) || value.length === 0) {
              callback(new Error("至少需要添加一个签约方"));
            } else {
              const validItems = value.filter(item =>
                item &&
                item.partyType &&
                item.partyName &&
                item.partyName.trim() !== ''
              );
              if (validItems.length === 0) {
                callback(new Error("至少需要添加一个完整的签约方信息"));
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
      label: $t("crm.contractinfo.paymentTerms"),
      prop: "paymentTerms",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      // 更新formatter函数，移除实际到账日期的显示
      formatter: (row, column, cellValue) => {
        if (!cellValue || !Array.isArray(cellValue)) {
          return '-';
        }
        return cellValue.map(item => {
          if (item && item.paymentStage && item.paymentAmount !== undefined && item.paymentAmount !== null) {
            let result = `${item.paymentStage}：${item.paymentAmount}`;
            if (item.returnDate) {
              result += `（回款日期：${item.returnDate}）`;
            }
            // 移除实际到账日期的显示
            return result;
          }
          return '';
        }).filter(item => item).join('、');
      },
      addDisplay: true,
      editDisplay: true,
      viewDisplay: true,
      span: 24,
      type: "dynamic",
      children: {
        align: 'center',
        headerAlign: 'center',
        rowAdd: (done) => {
          console.log('rowAdd 被调用');
          done({
            paymentStage: `回款阶段1`,
            paymentAmount: null,
            returnDate: null
            // 移除actualArrivalDate字段
          });
        },
        rowDel: (row, done) => {
          console.log('rowDel 被调用:', row);
          done();
        },
        column: [
          {
            label: "回款阶段",
            prop: "paymentStage",
            type: "input",
            span: 8,
            disabled: true,
            rules: []
          },
          {
            label: "回款金额(元)",
            prop: "paymentAmount",
            type: "number",
            span: 8,
            precision: 2,
            step: 0.01,
            min: 0,
            placeholder: "请输入回款金额",
            rules: [
              {
                required: true,
                message: "请输入回款金额",
                trigger: ["blur", "change"]
              },
              {
                validator: (rule, value, callback) => {
                  if (value !== null && value !== undefined && value < 0) {
                    callback(new Error("回款金额不能为负数"));
                  } else {
                    callback();
                  }
                },
                trigger: ["blur", "change"]
              }
            ]
          },
          {
            label: "预计回款日期",
            prop: "returnDate",
            type: "date",
            span: 8,
            format: "YYYY-MM-DD",
            valueFormat: "YYYY-MM-DD",
            placeholder: "请选择预计回款日期",
            rules: []
          }
        ]
      },
      addBtn: true,
      delBtn: true,
      minRows: 1,
      value: [
        {
          paymentStage: "回款阶段1",
          paymentAmount: null,
          returnDate: null
        }
      ]
    }, {
      label: $t("crm.contractinfo.contractStatus"),
      prop: "contractStatus",
      overHidden: true,
      sortable: true,
      search: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 10,
      type: "select",
      dicUrl: "/upms/dict/type/contract_status",
      props: {
        label: "label",
        value: "value"
      },
      showWordLimit: true,
      // 添加联动控制
      control: (val, form) => {
        console.log('合同状态变更:', val);
        if (val === "5") {
          return {
            changeReason: {
              display: true,
              required: true,
              placeholder: "请输入变更原因（必填）"
            },
            changeDate: {
              display: true,
              required: true,
              placeholder: "请选择变更日期（必填）"
            },
            terminationReason: {
              display: false,
              required: false
            },
            terminationDate: {
              display: false,
              required: false
            }
          };
        } else if (val === "6") {
          return {
            terminationReason: {
              display: true,
              required: true,
              placeholder: "请输入终止原因（必填）"
            },
            terminationDate: {
              display: true,
              required: true,
              placeholder: "请选择终止日期（必填）"
            },
            changeReason: {
              display: false,
              required: false
            },
            changeDate: {
              display: false,
              required: false
            }
          };
        } else {
          return {
            changeReason: {
              display: false,
              required: false
            },
            changeDate: {
              display: false,
              required: false
            },
            terminationReason: {
              display: false,
              required: false
            },
            terminationDate: {
              display: false,
              required: false
            }
          };
        }
      },
      rules: [
      ]
    }, {
      label: $t("crm.contractinfo.terminationReason"),
      prop: "terminationReason",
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
          validator: (rule, value, callback, source) => {
            // 通过source参数获取完整表单数据
            const contractStatus = source && source.contractStatus;

            if (contractStatus === "6") {
              if (!value || value.trim() === "") {
                callback(new Error("合同状态为终止时，终止原因为必填项"));
              } else if (value.length > 500) {
                callback(new Error($t("commons.lengthTips", { length: 500 })));
              } else {
                callback();
              }
            } else {
              if (value && value.length > 500) {
                callback(new Error($t("commons.lengthTips", { length: 500 })));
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
      label: $t("crm.contractinfo.terminationDate"),
      prop: "terminationDate",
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
      ]
    },
    {
      label: $t("crm.contractinfo.changeReason"),
      prop: "changeReason",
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
          validator: (rule, value, callback, source) => {
            // 通过source参数获取完整表单数据
            const contractStatus = source && source.contractStatus;

            if (contractStatus === "5") {
              if (!value || value.trim() === "") {
                callback(new Error("合同状态为变更时，变更原因为必填项"));
              } else if (value.length > 500) {
                callback(new Error($t("commons.lengthTips", { length: 500 })));
              } else {
                callback();
              }
            } else {
              if (value && value.length > 500) {
                callback(new Error($t("commons.lengthTips", { length: 500 })));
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
      label: $t("crm.contractinfo.changeDate"),
      prop: "changeDate",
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
          validator: (rule, value, callback, source) => {
            // 通过source参数获取完整表单数据
            const contractStatus = source && source.contractStatus;

            if (contractStatus === "5") {
              if (!value) {
                callback(new Error("合同状态为变更时，变更日期为必填项"));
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
      label: $t("crm.contractinfo.handoverDate"),
      prop: "handoverDate",
      overHidden: true,
      sortable: true,
      search: true,
      searchRange: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      type: "date",
      format: "YYYY-MM-DD",
      valueFormat: "YYYY-MM-DD HH:mm:ss",
      rules: [
      ]
    },
    {
      label: $t("crm.contractinfo.procurementMethods"),
      prop: "procurementMethods",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      type: "select",
      dicUrl: "/upms/dict/type/procurement_methods",
      props: {
        label: "label",
        value: "value"
      },
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.contractinfo.procurementMethods")]),
          trigger: ["blur", "change"]
        },
      ]
    },
    {
      label: $t("crm.contractinfo.signDate"),
      prop: "signDate",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      search: true,
      searchRange: true,
      searchLabelWidth: "auto",
      hide: false,
      type: "date",
      format: "YYYY-MM-DD",
      valueFormat: "YYYY-MM-DD HH:mm:ss",
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.contractinfo.signDate")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.contractinfo.effectiveDate"),
      prop: "effectiveDate",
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
      ]
    },
    {
      label: $t("crm.contractinfo.expiryDate"),
      prop: "expiryDate",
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
      ]
    },
    {
      label: $t("crm.contractinfo.accountManager"),
      prop: "accountManager",
      overHidden: true,
      sortable: true,
      search: true,
      type: "tree", // 改为树形选择器
      multiple: true,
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
      showCheckbox: true, // 不显示复选框
      expandOnClickNode: false, // 点击节点时不展开
      filterable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.contractinfo.accountManager​")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.contractinfo.projectManager"),
      prop: "projectManager",
      overHidden: true,
      sortable: true,
      search: true,
      type: "tree", // 改为树形选择器
      multiple: true,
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
      showCheckbox: true, // 不显示复选框
      expandOnClickNode: false, // 点击节点时不展开
      filterable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.contractinfo.projectManager")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.contractinfo.performanceBond"),
      prop: "performanceBond",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      rules: [
      ]
    },
    {
      label: $t("crm.contractinfo.performanceBondRecoveryClause"),
      prop: "performanceBondRecoveryClause",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      type: "textarea",
      maxlength: 1000,
      showWordLimit: true,
      minRows: 3,
      maxRows: 6,
      rules: [
        {
          max: 1000,
          message: $t("commons.lengthTips", { length: 1000 })
        }
      ]
    },
    {
      label: $t("crm.contractinfo.remark"),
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
      showWordLimit: true,
      rules: [
        {
          max: 65535,
          message: $t("commons.lengthTips", { length: 65535 })
        },
      ]
    },
    {
      label: $t("crm.contractinfo.creatorId"),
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
      rules: [
      ]
    },
    {
      label: $t("crm.contractinfo.createTime"),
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
      label: $t("crm.contractinfo.updaterId"),
      prop: "updaterId",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      viewDisabled: true,
      addDisplay: false,   // 新增时不显示
      editDisplay: false,  // 编辑时不显示
      viewDisplay: false, // 隐藏该列，不在表格中显示
      hide: true,
      rules: [
      ]
    },
    {
      label: $t("crm.contractinfo.updateTime"),
      prop: "updateTime",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      viewDisabled: true,
      hide: true,
      rules: [
      ]
    }, {
      label: $t("crm.contractinfo.contractinFile"),
      prop: "contractinFile",
      slot: true,  // 使用自定义插槽
      type: "array",
      fileText: "合同文件上传",
      loadText: "文件上传中，请稍等",
      action: "/upms/attachFiles/upload",
      tip: "例如合同审批、招投标文件、中标通知书、上会相关文件等……",
      hide: false,  // 修改：在表格中显示
      width: 200,   // 新增：设置列宽
      overHidden: true, // 新增：超出隐藏
      propsHttp: {
        res: "data",
      },
      rules: []
    },
    {
      label: $t("crm.contractinfo.attachmentPaths"),
      prop: "attachmentPaths",
      slot: true,  // 使用自定义插槽
      type: "array",
      span: 24,
      fileText: "关联附件上传",
      loadText: "文件上传中，请稍等",
      action: "/upms/attachFiles/upload",
      hide: false,  // 修改：在表格中显示
      width: 200,   // 新增：设置列宽
      overHidden: true, // 新增：超出隐藏
      multiple: true,
      limit: 20,
      showFileList: true,
      fileSize: 100,
      tip: "支持上传补充协议、结算单、取消协议等关联附件，单个文件不超过10MB",
      data: {
        dir: "contract/attachmentPaths/",
        systemName: "crm",
        type: "4",
        description: "合同附加信息"
      },
      propsHttp: {
        res: "data"
      },
      rules: []
    }
  ]
}
