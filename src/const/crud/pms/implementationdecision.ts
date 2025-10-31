import { FILE_CONST } from "@/const/file-const";
const columns = [
  {
    label: "项目名称",
    prop: "projectName",
    search: true
  },
  {
    label: "项目编号",
    prop: "projectCode",
    hide: true,
    overHidden: true,
    disabled: true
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
    },
    disabled: true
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
    },
    disabled: true
  },
  {
    label: "是否特殊管控项目",
    prop: "specialControl",
    overHidden: true,
    sortable: true,
    disabled: true,
    type: "select",
    dicUrl: "/upms/dict/type/pms_special_control",
    filterable: true,
    hide: false,
    minWidth: 150,
    rules: [
      {
        required: true,
        message: "请选择是否特殊管控项目",
        trigger: ["blur", "change"]
      }
    ]
  },
  {
    label: "项目预算(万元)",
    prop: "projectBudget"
  },
  {
    label: "实施决策日期",
    prop: "projectTime",
    type: "date",
    search: true,
    searchRange: true,
    format: "YYYY-MM-DD",
    valueFormat: "YYYY-MM-DD HH:mm:ss"
  },
  {
    label: "客户经理",
    prop: "customerManagerName"
  },
  {
    label: "项目经理",
    prop: "projectManagerName",
    search: true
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

export const formOption = {
  menu: false,
  submitBtn: false,
  emptyBtn: false,
  span: 12,
  detail: false,
  labelWidth: 180,
  group: [
    {
      label: "基本信息",
      prop: "baseInfo",
      arrow: false,
      collapse: true,
      column: [
        {
          label: "项目名称",
          prop: "projectName",
          type: "select",
          remote: true,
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
          label: "项目编号",
          prop: "projectCode",
          hide: true,
          overHidden: true,
          disabled: true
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
          },
          disabled: true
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
          },
          disabled: true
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
          label: "项目经理",
          prop: "projectManagerName",
          disabled: true
        },
        {
          label: "是否特殊管控项目",
          prop: "specialControl",
          overHidden: true,
          sortable: true,
          disabled: true,
          type: "select",
          dicUrl: "/upms/dict/type/pms_special_control",
          filterable: true,
          hide: false,
          minWidth: 150,
          rules: [
            {
              required: true,
              message: "请选择是否特殊管控项目",
              trigger: ["blur", "change"]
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
          label: "基本情况",
          prop: "basicInfo",
          type: "textarea",
          span: 24,
          minRows: 2,
          maxlength: 500,
          showWordLimit: true,
          rules: [
            {
              maxlength: 500,
              message: "最多输入500个字符"
            }
          ]
        },
        {
          label: "项目概况",
          prop: "projectDescription",
          type: "textarea",
          span: 24,
          minRows: 2,
          maxlength: 500,
          showWordLimit: true,
          rules: [
            {
              maxlength: 500,
              message: "最多输入500个字符"
            }
          ]
        },
        {
          label: "相关附件",
          prop: "attachment",
          type: "upload",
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
    },
    {
      label: "客户信息",
      prop: "customerInfo",
      arrow: false,
      collapse: true,
      column: [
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
          label: "联系人",
          prop: "contactName",
          rules: [
            {
              required: true,
              message: "请输入联系人"
            }
          ]
        },
        {
          label: "联系电话",
          prop: "contactPhone",
          rules: [
            {
              required: true,
              message: "请输入联系电话"
            }
          ]
        }
      ]
    },
    {
      label: "团队成员",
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
    }
  ]
};
