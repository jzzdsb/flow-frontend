import { useI18n } from "@/locales/setupI18n";
import { fileSizeFormatter } from "@/utils/index";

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
      label: $t("upms.attachfiles.id"),
      prop: "id",
      overHidden: true,
      sortable: true,
      hide: true,
      addDisplay: false, // 新增时不显示
      editDisplay: false, // 编辑时不显示
      viewDisplay: false, // 隐藏该列，不在表格中显示
      editDisabled: true,
      display: false,
      rules: []
    },
    {
      label: $t("upms.attachfiles.name"),
      prop: "name",
      overHidden: true,
      sortable: true,
      search: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 256,
      showWordLimit: true,
      rules: [
        {
          max: 256,
          message: $t("commons.lengthTips", { length: 256 })
        }
      ]
    },
    {
      label: $t("upms.attachfiles.path"),
      prop: "path",
      overHidden: true,
      sortable: true,
      hide: true,
      addDisplay: false, // 新增时不显示
      editDisplay: false, // 编辑时不显示
      viewDisplay: false, // 隐藏该列，不在表格中显示
      editDisabled: true,
      display: false,
      rules: []
    },
    {
      label: $t("upms.attachfiles.type"),
      prop: "type",
      overHidden: true,
      sortable: true,
      search: true,
      type: "select",
      dicUrl: "/upms/dict/type/attachfile_type",
      props: {
        label: "label",
        value: "value"
      },
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 128,
      showWordLimit: true,
      rules: [
        {
          max: 128,
          message: $t("commons.lengthTips", { length: 128 })
        }
      ]
    },
    {
      label: $t("upms.attachfiles.sizes"),
      prop: "sizes",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      formatter: fileSizeFormatter, // 添加格式化函数
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("upms.attachfiles.sizes")]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("upms.attachfiles.systemName"),
      prop: "systemName",
      overHidden: true,
      sortable: true,
      hide: false,
      addDisplay: false, // 新增时不显示
      editDisplay: false, // 编辑时不显示
      viewDisplay: false, // 隐藏该列，不在表格中显示
      editDisabled: true,
      display: false,
      rules: []
    },
    {
      label: $t("upms.attachfiles.remark"),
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
        }
      ]
    },
    {
      label: $t("upms.attachfiles.createId"),
      prop: "createId",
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
      label: $t("upms.attachfiles.updateId"),
      prop: "updateId",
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
      label: $t("upms.attachfiles.createTime"),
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
      label: $t("upms.attachfiles.updateTime"),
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
