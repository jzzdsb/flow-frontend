import { FILE_CONST } from "@/const/file-const";
const columns = [
  {
    label: "项目名称",
    prop: "projectName",
    search: true
  },
  {
    label: "评审状态",
    prop: "approvalStatus",
    type: "select",
    search: true,
    dicData: [
      {
        label: "草稿",
        value: "1"
      },
      {
        label: "初审中",
        value: "2"
      },
      {
        label: "初审通过",
        value: "3"
      }
    ]
  },
  {
    label: "提交人",
    prop: "creatorId",
    search: true
  },
  {
    label: "提交时间",
    prop: "createTime",
    type: "date",
    search: true,
    searchRange: true,
    format: "YYYY-MM-DD",
    valueFormat: "YYYY-MM-DD HH:mm:ss"
  },
  {
    label: "责任部门",
    prop: "responsibleDeptId",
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
    multiple: false
  },
  {
    label: "用户单位",
    prop: "companyId",
    search: true,
    type: "select",
    remote: true,
    dicUrl: "/pms/companyinfo/name?name={{key}}",
    props: {
      label: "companyName",
      value: "id"
    }
  },
  {
    label: "项目类型",
    prop: "projectCategory",
    type: "select",
    search: true,
    dicUrl: "/upms/dict/type/pms_project_category",
    props: {
      label: "label",
      value: "value"
    }
  },
  {
    label: "项目级别",
    prop: "projectLevel",
    overHidden: true,
    sortable: true,
    type: "select",
    dicUrl: "/upms/dict/type/pms_project_level",
    props: {
      label: "label",
      value: "value"
    }
  },
  {
    label: "项目预算(万元)",
    prop: "projectBudget"
  },
  {
    label: "立项时间",
    prop: "projectTime",
    type: "date",
    format: "YYYY-MM-DD",
    valueFormat: "YYYY-MM-DD HH:mm:ss"
  },
  {
    label: "客户经理",
    prop: "customerManagerName"
  },
  {
    label: "项目经理",
    prop: "projectManagerName"
  }
];

export const tableOption = {
  dialogDrag: false,
  dialogMenuPosition: "right",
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
  editBtn: false,
  addBtn: false,
  delBtn: true,
  copyBtn: false,
  filterBtn: true,
  labelWidth: 120,
  searchLabelWidth: "auto",
  column: columns
};

// 实施组织方案提交表单
export const formOption = {
  submitBtn: false,
  emptyBtn: false,
  menu: false,
  span: 12,
  labelWidth: 160,
  labelPosition: "right",
  detail: false,
  column: [
    {
      label: "提交人",
      prop: "creatorId",
      display: false
    },
    {
      label: "提交时间",
      prop: "createTime",
      type: "date",
      display: false,
      format: "YYYY-MM-DD",
      valueFormat: "YYYY-MM-DD HH:mm:ss"
    },
    {
      label: "项目名称",
      prop: "pmProjectId",
      remote: true,
      type: "select",
      dicUrl: "/pms/pmproject/page?projectName={{key}}",
      props: {
        label: "projectName",
        value: "id",
        res: "records"
      },
      rules: [
        {
          required: true,
          message: "请选择项目名称"
        }
      ]
    },
    {
      label: "项目编码",
      prop: "projectCode",
      disabled: true
    },
    {
      label: "项目类型",
      prop: "projectCategory",
      type: "select",
      dicUrl: "/upms/dict/type/pms_project_category",
      rules: [
        {
          required: true,
          message: "请选择项目类型"
        }
      ],
      disabled: true
    },
    {
      label: "项目级别",
      prop: "projectLevel",
      type: "select",
      dicUrl: "/upms/dict/type/pms_project_level",
      rules: [
        {
          required: true,
          message: "请选择项目级别"
        }
      ],
      disabled: true
    },
    {
      label: "责任部门",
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
      disabled: true
    },
    {
      label: "项目经理",
      prop: "projectManagerName",
      disabled: true
    },
    {
      label: "是否存在提前实施",
      prop: "advanceStatus",
      type: "select",
      // TODO： 数据字典
      dicData: [
        {
          label: "是",
          value: "1"
        },
        {
          label: "否",
          value: "0"
        }
      ],
      rules: [
        {
          required: true,
          message: "请选择是否存在提前实施"
        }
      ]
    },
    {
      label: "项目预算(万元)",
      prop: "projectBudget",
      type: "number",
      min: 0,
      rules: [
        {
          required: true,
          message: "请输入项目预算"
        }
      ]
    },
    {
      label: "项目实施组织方案",
      prop: "winningBidProofAttachments",
      type: "upload",
      span: 24,
      ...FILE_CONST.FILE_UPLOAD_PROPS_CONST,
      // TODO：文件类型
      data: {
        dir: `implementationplan/${FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_OTHERS}`,
        fileType: FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_OTHERS,
        sysName: FILE_CONST.FILE_BUCKET_CONST.PMS
      },
      rules: [
        {
          required: true,
          message: "项目实施组织方案不能为空",
          trigger: ["blur", "change"]
        }
      ]
    }
  ]
};
// 综合评审意见提交表单
export const formOption2 = {
  submitBtn: false,
  emptyBtn: false,
  menu: false,
  column: [
    {
      label: "项目名称",
      prop: "pmProjectId",
      remote: true,
      type: "select",
      dicUrl: "/pms/pmproject/page?projectName={{key}}",
      props: {
        label: "projectName",
        value: "id"
      },
      span: 12
    },
    {
      label: "项目编码",
      prop: "projectCode",
      span: 12,
      disabled: true
    },
    {
      label: "签审部门及人员",
      prop: "signingDeptPerson",
      type: "dynamic",
      span: 24,
      labelWidth: 140,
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
            label: "签审人员",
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
            label: "岗位",
            prop: "position",
            rules: [
              {
                required: true,
                message: "岗位不能为空",
                trigger: ["blur", "change"]
              }
            ]
          }
        ]
      }
    },
    {
      label: "综合评审意见",
      prop: "winningBidProofAttachments",
      type: "upload",
      span: 12,
      labelWidth: 140,
      ...FILE_CONST.FILE_UPLOAD_PROPS_CONST,
      // TODO：文件类型
      data: {
        dir: `implementationplan/${FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_OTHERS}`,
        fileType: FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_OTHERS,
        sysName: FILE_CONST.FILE_BUCKET_CONST.PMS
      },
      rules: [
        {
          required: true,
          message: "项目综合评审意见不能为空"
        }
      ]
    }
  ]
};
// 实施组织方案提交评审表单
export const formOption3 = {
  submitBtn: false,
  emptyBtn: false,
  menu: false,
  span: 12,
  labelWidth: 160,
  labelPosition: "right",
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
      label: "评审人员",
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
      label: "岗位",
      prop: "position",
      rules: [
        {
          required: true,
          message: "岗位不能为空",
          trigger: ["blur", "change"]
        }
      ]
    }
  ]
};
// 部门评审意见提交表单
export const formOption4 = {
  submitBtn: false,
  emptyBtn: false,
  menu: false,
  detail: true,
  size: "medium",
  labelWidth: 90,
  labelPosition: "right",
  column: [
    {
      label: "评审意见",
      prop: "winningBidProofAttachments",
      type: "textarea",
      span: 24,
      minRows: 4,
      maxlength: 300,
      showWordLimit: true
    },
    {
      label: "附件",
      prop: "winningBidProofAttachments",
      type: "upload",
      span: 24,
      ...FILE_CONST.FILE_UPLOAD_PROPS_CONST,
      // TODO：文件类型
      data: {
        dir: `implementationplan/${FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_OTHERS}`,
        fileType: FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_OTHERS,
        sysName: FILE_CONST.FILE_BUCKET_CONST.PMS
      }
    }
  ]
};
// 综合评审意见查看表单
export const formOption5 = {
  submitBtn: false,
  emptyBtn: false,
  menu: false,
  detail: true,
  size: "medium",
  span: 12,
  column: [
    {
      label: "发起人",
      prop: "creatorId"
    },
    {
      label: "发起时间",
      prop: "createTime"
    },
    {
      label: "附件",
      prop: "winningBidProofAttachments",
      type: "upload",
      span: 24,
      ...FILE_CONST.FILE_UPLOAD_PROPS_CONST,
      // TODO：文件类型
      data: {
        dir: `implementationplan/${FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_OTHERS}`,
        fileType: FILE_CONST.FILE_TYPE_CONST.PMS.PROJECT_OTHERS,
        sysName: FILE_CONST.FILE_BUCKET_CONST.PMS
      }
    }
  ]
};
// 综合评审意见部门表格
export const tableOption1 = {
  border: true,
  index: true,
  indexLabel: "序号",
  selection: false,
  menuAlign: "center",
  align: "center",
  addBtn: false,
  editBtn: false,
  delBtn: false,
  refreshBtn: false,
  gridBtn: false,
  columnBtn: false,
  column: [
    {
      label: "签审部门",
      prop: "organName"
    },
    {
      label: "评审人员",
      prop: "nickName"
    },
    {
      label: "岗位",
      prop: "position"
    },
    {
      label: "评审意见",
      prop: "winningBidProofAttachments"
    }
  ]
};
