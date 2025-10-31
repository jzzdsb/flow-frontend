import { FILE_CONST } from "@/const/file-const";
import { useI18n } from "@/locales/setupI18n";
const { $t } = useI18n();

const columns = [
  {
    label: $t("pms.pmpreproject.projectName"),
    prop: "pmPreProjectId",
    overHidden: true,
    remote: true,
    type: "select",
    dicUrl: "/pms/pmpreproject/page?projectName={{key}}",
    props: {
      label: "projectName",
      value: "id",
      res: "records"
    },
    rules: [
      {
        required: true,
        message: $t("commons.notNull", [$t("pms.pmpreproject.projectName")]),
        trigger: ["blur", "change"]
      }
    ],
    hide: true
  },
  {
    label: $t("pms.pmpreproject.projectName"),
    prop: "projectName",
    overHidden: true,
    sortable: true,
    search: true,
    searchRegex: true,
    addDisabled: false,
    editDisabled: false,
    viewDisabled: false,
    hide: false,
    minWidth: 120,
    maxlength: 255,
    showWordLimit: true,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", [$t("pms.pmpreproject.projectName")]),
        trigger: ["blur", "change"]
      },
      {
        max: 255,
        message: $t("commons.lengthTips", { length: 255 })
      }
    ]
  },
  {
    label: $t("pms.pmpreproject.projectCode"),
    prop: "projectCode",
    disabled: true, // 禁用
    hide: false,
    minWidth: 120
  },
  {
    label: $t("pms.pmpreproject.approvalStatus"),
    prop: "approvalStatus",
    dicUrl: "/upms/dict/type/pms_approval_status",
    overHidden: true,
    sortable: true,
    search: true,
    addDisplay: false,
    editDisplay: false,
    viewDisabled: false,
    hide: false,
    minWidth: 120
  },
  {
    label: $t("pms.pmpreproject.responsibleDeptId"),
    prop: "responsibleDeptId",
    overHidden: true,
    sortable: true,
    search: true,
    type: "tree",
    dicUrl: "/upms/organ/tree",
    disabled: true,
    props: {
      label: "name",
      value: "id",
      children: "children",
      isLeaf: "leaf"
    },
    multiple: false,
    filterable: true,
    hide: true,
    minWidth: 120,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", [
          $t("pms.pmpreproject.responsibleDeptName")
        ])
      }
    ]
  },
  {
    label: $t("pms.pmpreproject.responsibleDeptName"),
    prop: "responsibleDeptName",
    overHidden: true,
    sortable: true,
    addDisabled: true,
    editDisabled: true,
    viewDisabled: false,
    hide: false,
    minWidth: 120
  },
  {
    label: $t("pms.pmpreproject.companyId"),
    prop: "companyId",
    overHidden: true,
    sortable: true,
    search: true,
    type: "select",
    remote: true,
    dicUrl: "/pms/companyinfo/name?name={{key}}",
    props: {
      label: "companyName",
      value: "id"
    },
    disabled: true,
    filterable: true,
    addDisabled: false,
    editDisabled: false,
    viewDisabled: false,
    hide: false,
    maxlength: 255,
    showWordLimit: true,
    minWidth: 120,
    rules: [
      {
        max: 255,
        message: $t("commons.lengthTips", { length: 255 })
      }
    ]
  },
  {
    label: "项目性质",
    prop: "pmProjectNature",
    overHidden: true,
    sortable: true,
    type: "select",
    dicUrl: "/upms/dict/type/pms_pm_project_nature",
    props: {
      label: "label",
      value: "value"
    },
    filterable: true,
    disabled: false,
    hide: false,
    minWidth: 120,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", [$t("pms.pmpreproject.projectLevel")]),
        trigger: ["blur", "change"]
      }
    ]
  },
  {
    label: $t("pms.pmpreproject.projectLevel"),
    prop: "projectLevel",
    overHidden: true,
    sortable: true,
    type: "select",
    dicUrl: "/upms/dict/type/pms_project_level",
    props: {
      label: "label",
      value: "value"
    },
    disabled: true,
    filterable: true,
    addDisabled: false,
    editDisabled: false,
    viewDisabled: false,
    hide: false,
    minWidth: 120,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", [$t("pms.pmpreproject.projectLevel")]),
        trigger: ["blur", "change"]
      }
    ]
  },
  {
    label: $t("pms.pmpreproject.confidential"),
    prop: "confidential",
    overHidden: true,
    sortable: true,
    type: "select",
    dicUrl: "/upms/dict/type/pms_confidential",
    props: {
      label: "label",
      value: "value"
    },
    disabled: true,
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
        message: $t("commons.notNull", [$t("pms.pmpreproject.confidential")]),
        trigger: ["blur", "change"]
      },
      {
        max: 10,
        message: $t("commons.lengthTips", { length: 10 })
      }
    ]
  },
  {
    label: $t("pms.pmproject.specialControl"),
    prop: "specialControl",
    overHidden: true,
    sortable: true,
    type: "select",
    dicUrl: "/upms/dict/type/pms_special_control",
    filterable: true,
    hide: false,
    minWidth: 150,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", [$t("pms.pmproject.specialControl")]),
        trigger: ["blur", "change"]
      }
    ]
  },
  {
    label: $t("pms.pmpreproject.projectCategory"),
    prop: "projectCategory",
    overHidden: true,
    sortable: true,
    type: "select",
    dicUrl: "/upms/dict/type/pms_project_category",
    props: {
      label: "label",
      value: "value"
    },
    disabled: true,
    filterable: true,
    addDisabled: false,
    editDisabled: false,
    viewDisabled: false,
    hide: false,
    minWidth: 120,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", [
          $t("pms.pmpreproject.projectCategory")
        ]),
        trigger: ["blur", "change"]
      }
    ]
  },
  {
    label: "立项日期",
    prop: "createTime",
    overHidden: true,
    sortable: true,
    hide: false,
    display: false,
    minWidth: 120
  },
  {
    label: "客户经理",
    prop: "customerManager",
    overHidden: true,
    minWidth: 120
  },
  {
    label: $t("pms.pmpreproject.projectManagerId"),
    prop: "projectManagerId",
    overHidden: true,
    sortable: true,
    search: true,
    type: "select",
    dicUrl: "/upms/user/list",
    props: {
      label: "nickName",
      value: "id"
    },
    filterable: true,
    addDisabled: false,
    editDisabled: false,
    viewDisabled: false,
    hide: false,
    maxlength: 255,
    showWordLimit: true,
    minWidth: 120,
    rules: [
      {
        max: 255,
        message: $t("commons.lengthTips", { length: 255 })
      }
    ]
  },
  {
    label: $t("pms.pmpreproject.projectManagerName"),
    prop: "projectManagerName",
    overHidden: true,
    sortable: true,
    addDisabled: true,
    editDisabled: true,
    viewDisabled: true,
    hide: false,
    maxlength: 255,
    showWordLimit: true,
    minWidth: 120,
    rules: [
      {
        max: 255,
        message: $t("commons.lengthTips", { length: 255 })
      }
    ]
  },
  {
    label: "项目预计投资金额(万元)",
    prop: "estimatedInvestment",
    overHidden: true,
    sortable: true,
    addDisabled: false,
    editDisabled: false,
    viewDisabled: false,
    hide: true,
    labelWidth: 190,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", [$t("pms.pmpreproject.budgetEstimate")]),
        trigger: ["blur", "change"]
      }
    ]
  }
];
export const tableOption = {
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
  menu: true,
  addBtn: false,
  editBtn: false,
  delBtn: true,
  copyBtn: false,
  filterBtn: true,
  labelWidth: 120,
  searchLabelWidth: "auto",
  column: columns
};
function getColumns(fields: string[]) {
  const cols = columns.filter(col => fields.includes(col.prop));
  // cols按照fields顺序排序
  return cols.sort((a, b) => fields.indexOf(a.prop) - fields.indexOf(b.prop));
}
export function getFormOption() {
  const baseInfoGroupColumn = getColumns([
    "pmPreProjectId",
    "projectCode",
    "responsibleDeptId",
    "companyId",
    // "projectCategory",
    "pmProjectNature",
    "projectLevel",
    "confidential",
    "specialControl",
    "estimatedInvestment"
  ]);

  const formOption = {
    submitBtn: false,
    emptyBtn: false,
    labelWidth: 180,
    detail: false,
    labelPosition: "right",
    group: [
      {
        label: "基本信息",
        prop: "baseInfo",
        arrow: false,
        collapse: true,
        column: baseInfoGroupColumn
      },
      {
        label: "项目成员",
        prop: "projectMember",
        arrow: false,
        collapse: true,
        column: [
          {
            prop: "pmProjectTeamVos",
            type: "dynamic",
            span: 24,
            children: {
              align: "center",
              headerAlign: "center",
              column: [
                {
                  label: "部门",
                  prop: "organId",
                  type: "tree",
                  dicUrl: "/upms/organ/tree",
                  props: {
                    label: "name",
                    value: "id"
                  },
                  cascader: ["userId"],
                  rules: [
                    {
                      required: true,
                      message: "部门不能为空",
                      trigger: ["blur", "change"]
                    }
                  ]
                },
                {
                  width: 200,
                  label: "姓名",
                  prop: "userId",
                  type: "select",
                  filterable: true,
                  dicUrl: "/upms/user/organ/id?organId={{key}}",
                  props: {
                    label: "nickName",
                    value: "id"
                  },
                  rules: [
                    {
                      required: true,
                      message: "姓名不能为空",
                      trigger: ["blur", "change"]
                    }
                  ]
                },
                {
                  label: "项目角色",
                  prop: "roleName",
                  rules: [
                    {
                      required: true,
                      message: "项目角色不能为空",
                      trigger: ["blur", "change"]
                    }
                  ]
                },

                {
                  label: "工作职责",
                  prop: "jobDuties",
                  type: "textarea",
                  maxlength: 1000,
                  showWordLimit: true,
                  minRows: 2
                }
              ]
            }
          }
        ]
      },
      {
        label: "立项依据",
        prop: "projectBasis",
        arrow: false,
        collapse: true,
        column: [
          {
            label: $t("pms.pmpreproject.justification"),
            prop: "justification",
            type: "textarea",
            maxlength: 65535,
            showWordLimit: true,
            minRows: 2,
            span: 24,
            rules: [
              {
                required: true,
                message: $t("commons.notNull", [
                  $t("pms.pmpreproject.justification")
                ]),
                trigger: ["blur", "change"]
              },
              {
                max: 65535,
                message: $t("commons.lengthTips", { length: 65535 })
              }
            ]
          },
          {
            label: "项目定级依据",
            prop: "projectGradingReasonId",
            type: "select",
            // dicUrl: "/pms/projectGrade/list",
            // props: {
            //   label: "name",
            //   value: "id"
            // },
            desc: "还未定级？前去定级",
            span: 24,
            rules: [
              {
                required: false,
                message: "项目定级依据不能为空",
                trigger: ["blur", "change"]
              }
            ]
          },
          {
            label: "中标证明材料",
            prop: "winningBidProofAttachments",
            type: "upload",
            span: 12,
            ...FILE_CONST.FILE_UPLOAD_PROPS_CONST,
            data: {
              dir: `pmproject/${FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_BID}`,
              fileType: FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_BID,
              sysName: FILE_CONST.FILE_BUCKET_CONST.PMS
            },
            rules: [
              {
                required: true,
                message: "中标证明材料不能为空",
                trigger: ["blur", "change"]
              }
            ]
          },
          {
            label: "垫资实施项目界定依据",
            prop: "selfFundingDefinitionAttachments",
            type: "upload",
            span: 12,
            ...FILE_CONST.FILE_UPLOAD_PROPS_CONST,
            data: {
              dir: `pmproject/${FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_ADVANCE}`,
              fileType: FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_ADVANCE,
              sysName: FILE_CONST.FILE_BUCKET_CONST.PMS
            },
            rules: [
              {
                required: true,
                message: "垫资实施项目界定依据不能为空",
                trigger: ["blur", "change"]
              }
            ]
          },
          {
            label: "紧急实施请示程序",
            prop: "emergencyApprovalRequestAttachments",
            type: "upload",
            span: 12,
            ...FILE_CONST.FILE_UPLOAD_PROPS_CONST,
            data: {
              dir: `pmproject/${FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_EMERGENCY}`,
              fileType: FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_EMERGENCY,
              sysName: FILE_CONST.FILE_BUCKET_CONST.PMS
            },
            rules: [
              {
                required: true,
                message: "紧急实施请示程序不能为空",
                trigger: ["blur", "change"]
              }
            ]
          },
          {
            label: "可行性研究报告",
            prop: "feasibilityStudyReportAttachments",
            type: "upload",
            span: 12,
            ...FILE_CONST.FILE_UPLOAD_PROPS_CONST,
            data: {
              dir: `pmproject/${FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_STUDY}`,
              fileType: FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_STUDY,
              sysName: FILE_CONST.FILE_BUCKET_CONST.PMS
            },
            rules: [
              {
                required: true,
                message: "可行性研究报告不能为空",
                trigger: ["blur", "change"]
              }
            ]
          },
          {
            label: "专家评审意见表",
            prop: "expertReviewFormAttachments",
            type: "upload",
            span: 12,
            ...FILE_CONST.FILE_UPLOAD_PROPS_CONST,
            data: {
              dir: `pmproject/${FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_EXPERT}`,
              fileType: FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_EXPERT,
              sysName: FILE_CONST.FILE_BUCKET_CONST.PMS
            },
            rules: [
              {
                required: true,
                message: "专家评审意见表不能为空",
                trigger: ["blur", "change"]
              }
            ]
          },
          {
            label: "内审意见表",
            prop: "internalReviewFormAttachments",
            type: "upload",
            span: 12,
            ...FILE_CONST.FILE_UPLOAD_PROPS_CONST,
            data: {
              dir: `pmproject/${FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_INSIDE}`,
              fileType: FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_INSIDE,
              sysName: FILE_CONST.FILE_BUCKET_CONST.PMS
            },
            rules: [
              {
                required: true,
                message: "内审意见表不能为空",
                trigger: ["blur", "change"]
              }
            ]
          },
          {
            label: "评审意见修改表",
            prop: "reviewModificationFormAttachments",
            type: "upload",
            span: 12,
            ...FILE_CONST.FILE_UPLOAD_PROPS_CONST,
            data: {
              dir: `pmproject/${FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_REVIEW}`,
              fileType: FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_REVIEW,
              sysName: FILE_CONST.FILE_BUCKET_CONST.PMS
            },
            rules: [
              {
                required: true,
                message: "评审意见修改表不能为空",
                trigger: ["blur", "change"]
              }
            ]
          },
          {
            label: "其他附件",
            prop: "otherAttachments",
            type: "upload",
            span: 12,
            ...FILE_CONST.FILE_UPLOAD_PROPS_CONST,
            data: {
              dir: `pmproject/${FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_OTHERS}`,
              fileType: FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_OTHERS,
              sysName: FILE_CONST.FILE_BUCKET_CONST.PMS
            }
          }
        ]
      }
    ]
  };
  return formOption;
}
