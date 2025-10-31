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
      label: $t("crm.productinfo.id"),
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
      label: $t("crm.productinfo.productCode"),
      prop: "productCode",
      overHidden: true,
      sortable: true,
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
          message: $t("commons.notNull", [$t("crm.productinfo.productCode")]),
          trigger: ["blur", "change"]
        },
        {
          max: 50,
          message: $t("commons.lengthTips", { length: 50 })
        }
      ]
    },
    {
      label: $t("crm.productinfo.productName"),
      prop: "productName",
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
          message: $t("commons.notNull", [$t("crm.productinfo.productName")]),
          trigger: ["blur", "change"]
        },
        {
          max: 200,
          message: $t("commons.lengthTips", { length: 200 })
        },
      ]
    }, {
      label: $t("crm.productinfo.developmentType"),
      prop: "developmentType",
      overHidden: true,
      sortable: true,
      type: "select",
      dicUrl: "/upms/dict/type/development_type",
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
          message: $t("commons.notNull", [$t("crm.productinfo.developmentType")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.productinfo.dept"),
      prop: "dept",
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
      type: "select",
      dicUrl: "/upms/organ/list?type=4",
      props: {
        label: "name",
        value: "id"
      },
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.productinfo.dept")]),
          trigger: ["blur", "change"]
        },
        {
          max: 200,
          message: $t("commons.lengthTips", { length: 200 })
        },
      ]
    },
    {
      label: $t("crm.productinfo.productType"),
      prop: "productType",
      overHidden: true,
      sortable: true,
      type: "select",
      dicUrl: "/upms/dict/type/product_type",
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
        },
      ]
    },
    {
      label: $t("crm.productinfo.standardPrice"),
      prop: "standardPrice",
      type: "number",
      precision: 2,
      step: 0.01,
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.productinfo.standardPrice")]),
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
      label: $t("crm.productinfo.productStatus"),
      prop: "productStatus",
      overHidden: true,
      sortable: true,
      search: true,
      type: "select",
      dicUrl: "/upms/dict/type/product_status",
      props: {
        label: "label",
        value: "value"
      },
      filterable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.productinfo.productStatus")]),
          trigger: ["blur", "change"]
        },
      ]
    },
    {
      label: $t("crm.productinfo.warrantyPeriod"),
      prop: "warrantyPeriod",
      overHidden: true,
      sortable: true,
      type: "number",
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      rules: [
      ]
    },
    {
      label: $t("crm.productinfo.ownerUserId"),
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
          message: $t("commons.notNull", [$t("crm.productinfo.ownerUserId")]),
          trigger: ["blur", "change"]
        },
        {
          max: 32,
          message: $t("commons.lengthTips", { length: 32 })
        },
      ]
    },
    {
      label: $t("crm.productinfo.description"),
      prop: "description",
      overHidden: true,
      sortable: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      type: "textarea",
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.productinfo.description")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.productinfo.remark"),
      prop: "remark",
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
      label: $t("crm.productinfo.sortOrder"),
      prop: "sortOrder",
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
      label: $t("crm.productinfo.creatorId"),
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
      label: $t("crm.productinfo.createTime"),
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
      label: $t("crm.productinfo.updateTime"),
      prop: "updateTime",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      viewDisabled: false,
      hide: false,
      rules: [
      ]
    }, // 新增：产品附件列（启用插槽）
    {
      label: $t("crm.productinfo.file"),
      prop: "file",
      slot: true,
      type: "array",
      span: 24,
      fileText: "产品附件上传",
      loadText: "文件上传中，请稍等",
      action: "/upms/attachFiles/upload",
      hide: false,
      width: 200,
      overHidden: true,
      multiple: true,
      limit: 20,
      showFileList: true,
      fileSize: 100,
      tip: "支持上传产品相关附件，单个文件不超过10MB",
      data: {
        dir: "product/file/",
        systemName: "crm",
        type: "4",
        description: "产品附件"
      },
      propsHttp: {
        res: "data"
      },
      rules: []
    }
  ]
}
