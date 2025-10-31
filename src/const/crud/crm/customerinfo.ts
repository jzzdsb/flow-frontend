import { h } from "vue";
import { ElTag } from "element-plus";
import dayjs from "dayjs";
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
      label: "最近访问时间",
      prop: "visitTimeFilter",
      overHidden: true,
      type: "select",
      search: true,
      hide: true,
      display: false,
      dicData: [
        {
          label: "一周内",
          value: "oneWeekUnvisited"
        },
        {
          label: "一月内",
          value: "oneWeekToOneMonthUnvisited"
        },
        {
          label: "一个月以上",
          value: "oneMonthAboveUnvisited"
        }
      ]
    },
    {
      label: $t("crm.customerinfo.id"),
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
      label: $t("crm.customerinfo.companyId"),
      prop: "companyId",
      overHidden: true,
      sortable: true,
      type: "select",
      dicUrl: "/crm/companyinfo/list",
      props: {
        label: "companyName",
        value: "id"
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
          message: $t("commons.notNull", [$t("crm.customerinfo.companyName")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.customerinfo.customerName"),
      prop: "customerName",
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
          message: $t("commons.notNull", [$t("crm.customerinfo.customerName")]),
          trigger: ["blur", "change"]
        },
        {
          max: 255,
          message: $t("commons.lengthTips", { length: 255 })
        }
      ]
    },
    {
      label: "最后访问时间",
      prop: "lastVisitTime",
      overHidden: true,
      display: false,
      width: 150,
      render: ({ row }) => {
        const { lastVisitTime } = row;
        const diff = dayjs().diff(dayjs(lastVisitTime), "day");
        let type: "success" | "primary" | "warning" | "info" | "danger" =
          diff <= 7 ? "success" : diff <= 30 ? "warning" : "danger";
        return h(ElTag, { type: type }, () => lastVisitTime);
      }
    },
    {
      label: $t("crm.customerinfo.gender"),
      prop: "gender",
      overHidden: true,
      sortable: true,
      type: "select",
      dicUrl: "/upms/dict/type/wx_sex",
      props: {
        label: "label",
        value: "value"
      },
      filterable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.customerinfo.gender")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.customerinfo.phone"),
      prop: "phone",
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
          message: $t("commons.notNull", [$t("crm.customerinfo.phone")]),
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
      label: $t("crm.customerinfo.wechat"),
      prop: "wechat",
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
          max: 50,
          message: $t("commons.lengthTips", { length: 50 })
        }
      ]
    },
    {
      label: $t("crm.customerinfo.email"),
      prop: "email",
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
        },
        {
          pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
          message: "请输入正确的邮箱格式",
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.customerinfo.address"),
      prop: "address",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      type: "textarea",
      showWordLimit: true
    },
    {
      label: $t("crm.customerinfo.department"),
      prop: "department",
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
          message: $t("commons.notNull", [$t("crm.customerinfo.department")]),
          trigger: ["blur", "change"]
        },
        {
          max: 100,
          message: $t("commons.lengthTips", { length: 100 })
        }
      ]
    },
    {
      label: $t("crm.customerinfo.position"),
      prop: "position",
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
      label: $t("crm.customerinfo.customerType"),
      prop: "customerType",
      overHidden: true,
      sortable: true,
      type: "select",
      dicUrl: "/upms/dict/type/customer_type",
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
          message: $t("commons.notNull", [$t("crm.customerinfo.customerType")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.customerinfo.customerLevel"),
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
      showWordLimit: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("crm.customerinfo.customerLevel")
          ]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.customerinfo.ownerUserId"),
      prop: "ownerUserId",
      overHidden: true,
      sortable: true,
      search: true,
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
      checkStrictly: true, // 父子节点不关联
      showCheckbox: false, // 不显示复选框
      expandOnClickNode: false, // 点击节点时不展开
      filterable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("crm.customerinfo.ownerUserId")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("crm.customerinfo.remark"),
      prop: "remark",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      showWordLimit: true
    },
    {
      label: $t("crm.customerinfo.createTime"),
      prop: "createTime",
      overHidden: true,
      sortable: true,
      addDisplay: false, // 新增时不显示
      editDisplay: false, // 编辑时不显示
      viewDisabled: false,
      hide: false,
      rules: []
    },
    {
      label: $t("crm.customerinfo.updateTime"),
      prop: "updateTime",
      overHidden: true,
      sortable: true,
      addDisplay: false, // 新增时不显示
      editDisplay: false, // 编辑时不显示
      viewDisabled: false,
      hide: false,
      rules: []
    }
  ]
};
