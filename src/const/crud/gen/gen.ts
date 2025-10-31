/**
 * Copyright (C) 2024
 * All rights reserved, Designed By GcbdNovaX
 * 注意：
 * 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
 * 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
 * 一经发现盗用、分享等行为，将追究法律责任，后果自负
 */
import { useI18n } from "@/locales/setupI18n";
const { $t } = useI18n();
export const tableOption = {
  dialogDrag: true,
  border: true,
  index: true,
  stripe: true,
  menuAlign: "center",
  align: "center",
  addBtn: false,
  editBtn: false,
  delBtn: false,
  excelBtn: true,
  printBtn: false,
  menuType: "text",
  searchMenuSpan: 6,
  menuWidth: 300,
  column: [
    {
      label: $t("gen.gen.tableName"),
      prop: "tableName",
      sortable: true,
      align: "center"
    },
    {
      label: $t("gen.gen.tableComment"),
      prop: "tableComment",
      align: "center"
    },
    {
      label: $t("gen.gen.engine"),
      prop: "ENGINE",
      align: "center",
      hide: true
    },
    {
      type: "datetime",
      valueFormat: "timestamp",
      format: "YYYY-MM-DD HH:mm:ss",
      label: $t("gen.gen.createTime"),
      sortable: true,
      prop: "createTime",
      align: "center"
    }
  ]
};

export const formOption = {
  emptyBtn: false,
  column: [
    {
      label: $t("gen.gen.tableName"),
      prop: "tableName",
      disabled: true
    },
    {
      label: $t("gen.gen.serviceName"),
      prop: "genKey",
      type: "select",
      sortable: true,
      align: "center",
      rules: [
        {
          required: true,
          message: $t("gen.gen.enterServiceRouteKey"),
          trigger: "blur"
        }
      ],
      dicUrl: "/gen/generator/genkey/list"
    },
    {
      label: $t("gen.gen.packageName"),
      prop: "packageName",
      placeholder: $t("gen.gen.defaultPackageName")
    },
    {
      label: $t("gen.gen.module"),
      prop: "moduleName",
      placeholder: $t("gen.gen.defaultModule")
    },
    {
      label: $t("gen.gen.author"),
      prop: "author",
      placeholder: $t("gen.gen.defaultAuthor")
    },
    {
      label: $t("gen.gen.tablePrefix"),
      prop: "tablePrefix",
      placeholder: $t("gen.gen.removePrefix")
    },
    {
      label: $t("gen.gen.comment"),
      prop: "tableComment",
      placeholder: $t("gen.gen.loadTableComments")
    },
    {
      label: $t("gen.gen.parentMenuId"),
      prop: "parentMenuId",
      type: "tree",
      clearable: true,
      collapseTags: true,
      filterable: true,
      dicUrl: "/upms/menu/all/tree",
      props: {
        label: "label",
        value: "id",
        children: "children"
      },
      // 启用手动输入模式
      // allowCreate: true, // 允许创建新节点
      // filterMethod: (query, node) => {
      //   // 支持搜索现有节点
      //   return node.label.includes(query);
      // },
      // 处理手动输入的值
      // createMethod: query => {
      //   return {
      //     id: Date.now(), // 生成临时ID（实际需后端生成）
      //     label: query, // 输入文本作为节点名
      //     children: [] // 空子节点
      //   };
      // },
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("gen.gen.parentMenuId")]),
          trigger: ["blur", "change"]
        }
      ]
    }
  ]
};

export const tableDsOption = {
  dialogDrag: true,
  border: true,
  index: true,
  indexLabel: $t("commons.indexLabel"),
  stripe: true,
  menuAlign: "center",
  align: "center",
  column: [
    {
      label: $t("gen.gen.primaryKey"),
      prop: "id",
      hide: true,
      addDisplay: false,
      editDisplay: false
    },
    {
      label: $t("commons.createTime"),
      prop: "createTime",
      addDisplay: false,
      editDisplay: false,
      overHidden: true
    },
    {
      label: $t("gen.gen.updateTime"),
      prop: "updateTime",
      overHidden: true,
      addDisplay: false,
      editDisplay: false
    },
    {
      label: $t("gen.gen.username"),
      prop: "username",
      rules: [
        {
          required: true,
          message: $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    },
    {
      label: $t("gen.gen.password"),
      prop: "password"
    },
    {
      label: $t("gen.gen.name"),
      prop: "name",
      rules: [
        {
          required: true,
          message: $t("commons.notNull"),
          trigger: "blur"
        }
      ]
    },
    {
      label: "jdbcUrl",
      prop: "url",
      rules: [
        {
          required: true,
          message: $t("commons.notNull"),
          trigger: "blur"
        }
      ],
      type: "textarea",
      overHidden: true,
      labelTip:
        "例如：jdbc:mysql://localhost:3306/你的库名?characterEncoding=utf8&zeroDateTimeBehavior=convertToNull&useSSL=false&useJDBCCompliantTimezoneShift=true&useLegacyDatetimeCode=false&serverTimezone=GMT%2B8&allowMultiQueries=true&allowPublicKeyRetrieval=true"
    }
  ]
};

export const tableColumnOption = {
  addBtn: false,
  addRowBtn: false,
  cellBtn: true,
  editBtn: true,
  delBtn: false,
  menuWidth: 100,
  height: "800px",
  // height: "auto",
  dialogWidth: "50%",
  dialogClickModal: false,
  refreshBtn: false,
  searchShow: false,
  searchMenuSpan: 6,
  tip: false,
  border: true,
  index: true,
  stripe: false,
  align: "center",
  menuAlign: "center",
  labelWidth: 120,
  rowKey: "columnId",
  menu: false,
  column: [
    {
      label: "编号",
      prop: "columnId",
      addDisplay: false,
      editDisplay: false,
      search: false,
      span: 24,
      hide: true,
      rules: [{ required: true, message: "编号不能为空", trigger: "blur" }]
    },
    {
      label: "归属表编号",
      prop: "tableId",
      search: true,
      span: 12,
      rules: [
        { required: true, message: "归属表编号不能为空", trigger: "blur" }
      ],
      hide: true
    },
    {
      label: "列名称",
      prop: "columnName",
      search: true,
      span: 12,
      cell: false,
      width: 120,
      fixed: true,
      rules: [{ required: true, message: "列名称不能为空", trigger: "blur" }]
    },
    {
      label: "列描述",
      prop: "columnComment",
      span: 12,
      width: 120,
      fixed: true,
      cell: true
    },
    {
      label: "列详细描述",
      prop: "columnRemark",
      span: 12,
      width: 120,
      cell: true
    },
    {
      label: "列类型",
      prop: "columnType",
      span: 12,
      width: 120,
      cell: true
    },
    {
      label: "主键字段",
      prop: "columnKey",
      span: 12,
      width: 120,
      cell: false
    },
    {
      label: "限制长度",
      prop: "maxLength",
      type: "number",
      span: 12,
      width: 120,
      cell: true
    },
    {
      label: "是否主键",
      prop: "isPk",
      type: "switch",
      span: 12,
      width: 120,
      cell: true,
      value: "0",
      dicData: [
        { label: "否", value: "0" },
        { label: "是", value: "1" }
      ]
    },
    {
      label: "是否自增",
      prop: "isIncrement",
      type: "switch",
      span: 12,
      width: 120,
      cell: true,
      value: "0",
      dicData: [
        { label: "否", value: "0" },
        { label: "是", value: "1" }
      ]
    },
    {
      label: "是否必填",
      prop: "isRequired",
      type: "switch",
      span: 12,
      width: 120,
      cell: true,
      dicData: [
        { label: "否", value: "0" },
        { label: "是", value: "1" }
      ]
    },
    {
      label: "是否插入字段",
      prop: "isInsert",
      type: "switch",
      span: 12,
      width: 120,
      cell: true,
      dicData: [
        { label: "否", value: "0" },
        { label: "是", value: "1" }
      ]
    },
    {
      label: "是否编辑字段",
      prop: "isEdit",
      type: "switch",
      span: 12,
      width: 120,
      cell: true,
      dicData: [
        { label: "否", value: "0" },
        { label: "是", value: "1" }
      ]
    },
    {
      label: "是否预览字段",
      prop: "isView",
      type: "switch",
      span: 12,
      width: 120,
      cell: true,
      dicData: [
        { label: "否", value: "0" },
        { label: "是", value: "1" }
      ]
    },
    {
      label: "是否列表字段",
      prop: "isList",
      type: "switch",
      span: 12,
      width: 120,
      cell: true,
      dicData: [
        { label: "否", value: "0" },
        { label: "是", value: "1" }
      ]
    },
    {
      label: "是否查询字段",
      prop: "isQuery",
      type: "switch",
      span: 12,
      width: 120,
      cell: true,
      dicData: [
        { label: "否", value: "0" },
        { label: "是", value: "1" }
      ]
    },
    {
      label: "查询方式",
      prop: "queryType",
      span: 12,
      width: 120,
      cell: true,
      type: "select",
      value: "EQ",
      dicData: [
        { label: "等于", value: "EQ" },
        { label: "不等于", value: "NE" },
        { label: "模糊匹配", value: "LIKE" },
        { label: "大于", value: "GT" },
        { label: "大于等于", value: "GE" },
        { label: "小于", value: "LT" },
        { label: "小于等于", value: "LE" },
        { label: "IN查询", value: "IN" },
        { label: "范围查询", value: "BETWEEN" }
      ]
    },
    {
      label: "显示类型",
      prop: "htmlType",
      span: 12,
      width: 120,
      cell: true,
      type: "select",
      value: "input",
      dicData: [
        { label: "文本框", value: "input" },
        { label: "文本域", value: "textarea" },
        { label: "数字输入框", value: "number" },
        { label: "下拉框", value: "select" },
        { label: "复选框", value: "checkbox" },
        { label: "密码框", value: "password" },
        { label: "单选框", value: "radio" },
        { label: "日期控件", value: "date" },
        { label: "日期时间", value: "datetime" },
        { label: "时间选择", value: "time" },
        { label: "周选择", value: "week" },
        { label: "月选择", value: "month" },
        { label: "年选择", value: "year" },
        { label: "日期范围", value: "daterange" },
        { label: "日期时间范围", value: "datetimerange" },
        { label: "月范围", value: "monthrange" },
        { label: "年范围", value: "yearrange" },
        { label: "多日期选择", value: "dates" },
        { label: "多月选择", value: "months" },
        { label: "多年选择", value: "years" },
        { label: "开关", value: "switch" },
        { label: "上传", value: "upload" },
        { label: "数组", value: "array" },
        { label: "树形", value: "tree" },
        { label: "表格", value: "table" },
        { label: "颜色选择", value: "color" },
        { label: "标签", value: "tag" },
        { label: "评分", value: "rate" },
        { label: "滑块", value: "slider" }
      ]
    },
    {
      label: "字典类型",
      prop: "dictType",
      span: 12,
      width: 120,
      cell: true,
      dicUrl: "/gen/generator/dict/list"
    },
    {
      label: "排序",
      prop: "sort",
      type: "number",
      span: 12,
      width: 120,
      cell: true,
      value: 0
    },
    {
      label: "排序方式",
      prop: "sortMethod",
      span: 12,
      cell: true,
      width: 120,
      type: "select",
      clearable: true,
      dicData: [
        { label: "升序", value: "asc" },
        { label: "降序", value: "desc" }
      ]
    },
    {
      label: "请求地址",
      prop: "url",
      span: 24,
      width: 120,
      cell: true,
      placeholder: "文件上传地址等",
      tip: "文件上传地址、字典地址等"
    },
    {
      label: "枚举数据",
      prop: "dictData",
      span: 24,
      width: 120,
      cell: true,
      placeholder: "逗号分割(0-'男',1-'女')",
      tip: "逗号分割，值在前，如：0-'男',1-'女'"
    },
    {
      label: "其他配置",
      prop: "otherOptions",
      span: 24,
      width: 120,
      cell: true,
      placeholder: "逗号分割(size:'small',gutter:4)",
      tip: "逗号分割，如：size:'small',gutter:4"
    }
  ]
};
