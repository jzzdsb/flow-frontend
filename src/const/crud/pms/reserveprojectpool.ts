import { useI18n } from "@/locales/setupI18n";
const { $t } = useI18n();
import { FILE_CONST } from "@/const/file-const";
const columns = [
  {
    label: $t("pms.reserveprojectpool.reserveProjectName"),
    prop: "reserveProjectName",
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
    minWidth: 120,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", [
          $t("pms.reserveprojectpool.reserveProjectName")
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
    label: $t("pms.reserveprojectpool.reserveProjectCode"),
    prop: "reserveProjectCode",
    overHidden: true,
    sortable: true,
    addDisabled: true,
    editDisabled: true,
    viewDisabled: true,
    hide: false,
    maxlength: 50,
    minWidth: 120,
    showWordLimit: true,
    rules: [
      {
        required: false,
        message: $t("commons.notNull", [
          $t("pms.reserveprojectpool.reserveProjectCode")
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
    label: $t("pms.reserveprojectpool.approvalStatus"),
    prop: "approvalStatus",
    type: "select",
    dicUrl: "/upms/dict/type/pms_approval_status",
    overHidden: true,
    sortable: true,
    search: true,
    addDisabled: true,
    editDisabled: true,
    viewDisabled: false,
    addDisplay: false,
    editDisplay: false,
    hide: false,
    maxlength: 10,
    minWidth: 120,
    showWordLimit: true
  },
  {
    label: $t("pms.reserveprojectpool.responsibleDeptId"),
    prop: "responsibleDeptId",
    type: "tree",
    dicUrl: "/upms/organ/tree",
    props: {
      label: "name",
      value: "id",
      children: "children",
      isLeaf: "leaf"
    },
    cascader: ["ownerId"],
    overHidden: true,
    sortable: true,
    addDisabled: false,
    editDisabled: false,
    viewDisabled: false,
    hide: true,
    maxlength: 32,
    showWordLimit: true,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", [
          $t("pms.reserveprojectpool.responsibleDeptName")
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
    label: $t("pms.reserveprojectpool.responsibleDeptName"),
    prop: "responsibleDeptName",
    overHidden: true,
    sortable: true,
    search: true,
    searchRegex: true,
    addDisabled: false,
    editDisabled: false,
    viewDisabled: false,
    hide: false,
    display: false,
    maxlength: 100,
    showWordLimit: true,
    minWidth: 120,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", [
          $t("pms.reserveprojectpool.responsibleDeptName")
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
    label: $t("pms.reserveprojectpool.ownerId"),
    prop: "ownerId",
    type: "select",
    filterable: true,
    dicUrl: "/upms/user/organ/id?organId={{responsibleDeptId}}",
    props: {
      label: "nickName",
      value: "id"
    },
    overHidden: true,
    sortable: true,
    addDisabled: false,
    editDisabled: false,
    viewDisabled: false,
    hide: true,
    display: true,
    maxlength: 32,
    showWordLimit: true,
    minWidth: 120,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", [
          $t("pms.reserveprojectpool.ownerName")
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
    label: $t("pms.reserveprojectpool.ownerName"),
    prop: "ownerName",
    overHidden: true,
    sortable: true,
    search: true,
    searchRegex: true,
    addDisabled: false,
    editDisabled: false,
    viewDisabled: false,
    hide: true,
    display: false,
    maxlength: 100,
    showWordLimit: true,
    minWidth: 120,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", [
          $t("pms.reserveprojectpool.ownerName")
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
    label: "项目建设地",
    prop: "reserveProjectLocation",
    overHidden: true,
    sortable: true,
    maxlength: 100,
    showWordLimit: true,
    minWidth: 120,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", ["项目建设地"]),
        trigger: ["blur", "change"]
      },
      {
        max: 100,
        message: $t("commons.lengthTips", { length: 100 }),
        trigger: ["blur", "change"]
      }
    ],
    showTab: ["4"] // 自定义属性，仅在项目类型是"4"时显示
  },
  {
    label: "行业分类代码",
    prop: "industryCd",
    type: "select",
    dicUrl: "/upms/dict/type/pms_industry_cd",
    overHidden: true,
    sortable: true,
    minWidth: 120,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", ["行业分类代码"])
      }
    ],
    showTab: ["4"] // 自定义属性，仅在项目类型是"自主投资"时显示
  },
  {
    label: "主业-非主业",
    prop: "business",
    type: "select",
    dicUrl: "/upms/dict/type/pms_business",
    overHidden: true,
    sortable: true,
    minWidth: 120,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", ["行业分类代码"])
      }
    ],
    showTab: ["4"] // 自定义属性，仅在项目类型是"自主投资"时显示
  },
  {
    label: "投资估算(万元)",
    prop: "estInvestment",
    overHidden: true,
    sortable: true,
    type: "number",
    min: 0,
    minWidth: 130,
    rules: [
      {
        required: true,
        message: "投资估算(万元)不能为空"
      }
    ],
    showTab: ["4"] // 自定义属性，仅在项目类型是"4"时显示
  },
  {
    label: "项目状态",
    prop: "reserveProjectStatus",
    type: "select",
    dicUrl: "/upms/dict/type/pms_pm_project_status",
    props: {
      label: "label",
      value: "value"
    },
    overHidden: true,
    sortable: true,
    minWidth: 120,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", ["项目状态"])
      }
    ],
    showTab: ["4"] // 自定义属性，仅在项目类型是"自主投资"时显示
  },
  {
    label: $t("pms.reserveprojectpool.reserveProjectSource"),
    prop: "reserveProjectSource",
    type: "select",
    dicUrl: "/upms/dict/type/pms_project_source",
    props: {
      label: "label",
      value: "value"
    },
    overHidden: true,
    sortable: true,
    search: true,
    filterable: true,
    addDisabled: false,
    editDisabled: false,
    viewDisabled: false,
    hide: false,
    maxlength: 10,
    showWordLimit: true,
    minWidth: 120,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", [
          $t("pms.reserveprojectpool.reserveProjectSource")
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
    label: $t("pms.reserveprojectpool.companyId"),
    prop: "companyId",
    type: "select",
    remote: true,
    dicUrl: "/pms/companyinfo/name?name={{key}}",
    props: {
      label: "companyName",
      value: "id"
    },
    overHidden: true,
    sortable: true,
    addDisabled: false,
    editDisabled: false,
    viewDisabled: false,
    search: true,
    hide: false,
    maxlength: 32,
    showWordLimit: true,
    minWidth: 120,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", [
          $t("pms.reserveprojectpool.companyId")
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
    label: $t("pms.reserveprojectpool.reserveProjectNature"),
    prop: "reserveProjectNature",
    overHidden: true,
    sortable: true,
    type: "select",
    dicUrl: "/upms/dict/type/pms_project_nature",
    props: {
      label: "label",
      value: "value"
    },
    filterable: true,
    addDisabled: false,
    editDisabled: false,
    viewDisabled: false,
    hide: false,
    maxlength: 10,
    showWordLimit: true,
    minWidth: 120,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", [
          $t("pms.reserveprojectpool.reserveProjectNature")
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
    label: $t("pms.reserveprojectpool.priority"),
    prop: "priority",
    overHidden: true,
    sortable: true,
    type: "select",
    dicUrl: "/upms/dict/type/pms_priority",
    props: {
      label: "label",
      value: "value"
    },
    filterable: true,
    addDisabled: false,
    editDisabled: false,
    viewDisabled: false,
    hide: false,
    maxlength: 10,
    showWordLimit: true,
    minWidth: 120,
    rules: [
      {
        max: 10,
        message: $t("commons.lengthTips", { length: 10 })
      }
    ]
  },
  {
    label: $t("pms.reserveprojectpool.planStartTime"),
    prop: "planStartTime",
    overHidden: true,
    sortable: true,
    addDisabled: false,
    editDisabled: false,
    viewDisabled: false,
    hide: false,
    type: "date",
    format: "YYYY-MM-DD",
    valueFormat: "YYYY-MM-DD HH:mm:ss",
    minWidth: 120,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", [
          $t("pms.reserveprojectpool.planStartTime")
        ]),
        trigger: ["blur", "change"]
      }
    ]
  },
  {
    label: $t("pms.reserveprojectpool.planEndTime"),
    prop: "planEndTime",
    overHidden: true,
    sortable: true,
    addDisabled: false,
    editDisabled: false,
    viewDisabled: false,
    hide: false,
    type: "date",
    format: "YYYY-MM-DD",
    valueFormat: "YYYY-MM-DD HH:mm:ss",
    minWidth: 120,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", [
          $t("pms.reserveprojectpool.planEndTime")
        ]),
        trigger: ["blur", "change"]
      }
    ]
  },
  {
    label: $t("pms.reserveprojectpool.approvalTime"),
    prop: "approvalTime",
    type: "date",
    format: "YYYY-MM-DD",
    valueFormat: "YYYY-MM-DD HH:mm:ss",
    search: true,
    searchRange: true,
    overHidden: true,
    sortable: true,
    addDisabled: true,
    editDisabled: true,
    viewDisabled: false,
    addDisplay: false,
    editDisplay: false,
    hide: false,
    minWidth: 120,
    rules: []
  },
  {
    label: $t("pms.reserveprojectpool.submitTime"),
    prop: "submitTime",
    overHidden: true,
    sortable: true,
    addDisabled: true,
    editDisabled: true,
    viewDisabled: false,
    addDisplay: false,
    editDisplay: false,
    minWidth: 120,
    hide: false,
    rules: []
  },
  {
    label: $t("pms.reserveprojectpool.remark"),
    prop: "remark",
    overHidden: true,
    sortable: true,
    addDisabled: false,
    editDisabled: false,
    viewDisabled: true,
    hide: true,
    maxlength: 300,
    showWordLimit: true,
    type: "textarea",
    minRows: 3,
    span: 24,
    rules: [
      {
        max: 300,
        message: $t("commons.lengthTips", { length: 300 })
      }
    ]
  },
  {
    label: "相关附件",
    prop: "attachments",
    overHidden: true,
    sortable: true,
    addDisabled: false,
    editDisabled: false,
    viewDisabled: false,
    hide: true,
    type: "upload",
    tip: "必须上传项目建议书",
    ...FILE_CONST.FILE_UPLOAD_PROPS_CONST,
    data: {
      dir: `reserveprojectpool/${FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_RESERVE}`,
      fileType: FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_RESERVE,
      sysName: FILE_CONST.FILE_BUCKET_CONST.PMS
    },
    span: 24,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", ["附件"]),
        trigger: ["blur", "change"]
      }
    ]
  },
  {
    label: $t("pms.reserveprojectpool.id"),
    prop: "id",
    overHidden: true,
    sortable: true,
    addDisabled: true,
    editDisabled: true,
    display: false,
    maxlength: 32,
    showWordLimit: true,
    hide: true
  }
];
export const getTableOption = (tab: string) => {
  const option = {
    dialogDrag: true,
    dialogMenuPosition: "center",
    border: true,
    stripe: true,
    menuAlign: "center",
    align: "center",
    menuType: "text",
    searchShow: true,
    excelBtn: true,
    printBtn: true,
    viewBtn: false,
    searchMenuSpan: 6,
    columnSort: true,
    filters: true,
    index: true,
    indexLabel: "序号",
    sortable: true,
    selection: true,
    reserveSelection: true,
    addBtnText: "储备项目申报",
    menu: true,
    editBtn: true,
    delBtn: false,
    copyBtn: false,
    filterBtn: true,
    labelWidth: "auto",
    searchLabelWidth: "auto",
    column: []
  };
  option.column = columns.filter(c => {
    if (c?.showTab) {
      return c.showTab.includes(tab);
    }
    return true;
  });
  return option;
};
