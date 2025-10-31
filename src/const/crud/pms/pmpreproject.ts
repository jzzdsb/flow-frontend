import { useI18n } from "@/locales/setupI18n";
import { FILE_CONST } from "@/const/file-const";
const { $t } = useI18n();

const columns = [
  {
    label: $t("pms.pmpreproject.projectName"),
    prop: "projectName",
    overHidden: true,
    sortable: true,
    search: true,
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
    overHidden: true,
    sortable: true,
    hide: false,
    disabled: true,
    minWidth: 120
  },
  {
    label: $t("pms.pmpreproject.approvalStatus"),
    prop: "approvalStatus",
    type: "select",
    dicUrl: "/upms/dict/type/pms_approval_status",
    overHidden: true,
    sortable: true,
    search: true,
    hide: false,
    display: false, // 表单不显示
    minWidth: 120
  },
  {
    label: $t("pms.pmpreproject.responsibleDeptId"),
    prop: "responsibleDeptId",
    sortable: true,
    search: true,
    type: "tree",
    dicUrl: "/upms/organ/tree",
    props: {
      label: "name",
      value: "id",
      children: "children",
      isLeaf: "leaf"
    },
    minWidth: 120,
    rules: [
      {
        required: false,
        message: $t("commons.notNull", [
          $t("pms.pmpreproject.responsibleDeptId")
        ]),
        trigger: ["blur", "change"]
      }
    ]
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
    filterable: true,
    hide: false,
    maxlength: 255,
    showWordLimit: true,
    minWidth: 120
  },
  {
    label: $t("pms.pmpreproject.fundingSource"),
    prop: "fundingSource",
    sortable: true,
    type: "select",
    dicUrl: "/upms/dict/type/pms_funding_source",
    filterable: true,
    minWidth: 120,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", [$t("pms.pmpreproject.fundingSource")]),
        trigger: ["blur", "change"]
      }
    ]
  },
  {
    label: $t("pms.pmpreproject.budgetEstimate"),
    prop: "budgetEstimate",
    sortable: true,
    minWidth: 130,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", [$t("pms.pmpreproject.budgetEstimate")]),
        trigger: ["blur", "change"]
      }
    ]
  },
  {
    label: $t("pms.pmpreproject.projectCategory"),
    prop: "projectCategory",
    type: "select",
    dicUrl: "/upms/dict/type/pms_project_category",
    props: {
      label: "label",
      value: "value"
    },
    hiden: true,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", [
          $t("pms.pmpreproject.projectCategory")
        ]),
        trigger: ["blur", "change"]
      }
    ],
    control: val => {
      // 市场类-关联商机，其他类-储备项目
      if (val == "1") {
        return {
          opportunityOrReserveId: {
            remote: true,
            type: "select",
            dicUrl: "/pms/opportunityinfo/page?opportunityName={{key}}",
            props: {
              label: "opportunityName",
              value: "id",
              res: "records"
            }
          }
        };
      } else {
        return {
          opportunityOrReserveId: {
            remote: true,
            type: "select",
            dicUrl: "/pms/reserveprojectpool/page?reserveProjectName={{key}}",
            props: {
              label: "reserveProjectName",
              value: "id",
              res: "records"
            }
          }
        };
      }
    }
  },
  {
    label: $t("pms.pmpreproject.projectLevel"),
    prop: "projectLevel",
    type: "select",
    dicUrl: "/upms/dict/type/pms_project_level",
    sortable: true,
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
    type: "select",
    dicUrl: "/upms/dict/type/pms_confidential",
    sortable: true,
    minWidth: 120,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", [$t("pms.pmpreproject.confidential")]),
        trigger: ["blur", "change"]
      }
    ]
  },
  {
    label: "客户经理",
    prop: "customerManager",
    sortable: true,
    minWidth: 120,
    display: false // 表单不显示
  },
  {
    label: $t("pms.pmpreproject.preApprovalTime"),
    prop: "preApprovalTime",
    type: "date",
    format: "YYYY-MM-DD",
    valueFormat: "YYYY-MM-DD HH:mm:ss",
    sortable: true,
    search: true,
    searchRange: true,
    minWidth: 120,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", [
          $t("pms.pmpreproject.preApprovalTime")
        ]),
        trigger: ["blur", "change"]
      }
    ]
  },
  {
    label: $t("pms.pmpreproject.planDeliveryTime"),
    prop: "planDeliveryTime",
    type: "date",
    format: "YYYY-MM-DD",
    valueFormat: "YYYY-MM-DD HH:mm:ss",
    sortable: true,
    minWidth: 120,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", [
          $t("pms.pmpreproject.planDeliveryTime")
        ]),
        trigger: ["blur", "change"]
      }
    ]
  },
  {
    label: $t("pms.pmpreproject.opportunityOrReserveId"),
    prop: "opportunityOrReserveId",
    hide: true,
    type: "select",
    filterable: true,
    rules: [
      {
        required: true,
        message: $t("commons.notNull", [
          $t("pms.pmpreproject.opportunityOrReserveId")
        ]),
        trigger: ["blur", "change"]
      }
    ]
  },
  {
    label: $t("pms.pmpreproject.opportunityOrReserveId"),
    prop: "opportunityOrReserveName",
    overHidden: true,
    hide: false,
    minWidth: 160,
    display: false // 表单不显示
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
    "projectName",
    "projectCode",
    "responsibleDeptId",
    "companyId",
    "fundingSource",
    "budgetEstimate",
    "projectCategory",
    "projectLevel",
    "confidential",
    "preApprovalTime",
    "planDeliveryTime",
    "opportunityOrReserveId"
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
        label: "项目概况",
        prop: "projectOverview",
        arrow: false,
        collapse: true,
        column: [
          {
            label: "项目概述",
            prop: "projectDescription",
            type: "textarea",
            maxlength: 1000,
            showWordLimit: true,
            minRows: 2,
            span: 24,
            rules: [
              {
                required: true,
                message: "项目概述不能为空"
              },
              {
                max: 1000,
                message: $t("commons.lengthTips", { length: 1000 })
              }
            ]
          }
        ]
      },
      {
        label: "项目成员",
        prop: "projectMember",
        arrow: false,
        collapse: true,
        column: [
          {
            prop: "pmPreProjectTeams",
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
            maxlength: 1000,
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
                max: 1000,
                message: $t("commons.lengthTips", { length: 1000 })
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
            label: "项目建议书",
            prop: "preProjectProposalAttachments",
            type: "upload",
            span: 12,
            ...FILE_CONST.FILE_UPLOAD_PROPS_CONST,
            data: {
              dir: `pmpreproject/${FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_PROPOSAL}`,
              fileType: FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_PROPOSAL,
              sysName: FILE_CONST.FILE_BUCKET_CONST.PMS
            },
            rules: [
              {
                required: true,
                message: "项目建议书不能为空",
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
              dir: `pmpreproject/${FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_OTHER}`,
              fileType: FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_OTHER,
              sysName: FILE_CONST.FILE_BUCKET_CONST.PMS
            }
          }
        ]
      }
    ]
  };
  return formOption;
}
