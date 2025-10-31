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
  editBtn: false,
  delBtn: false,
  copyBtn: false,
  filterBtn: true,
  labelWidth: "auto",
  searchLabelWidth: "auto",
  addBtn: false,
  column: [
    {
      label: $t("pms.opportunityinfo.opportunityCode"),
      prop: "opportunityCode",
      overHidden: true,
      sortable: true,
      search: false,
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
            $t("pms.opportunityinfo.opportunityCode")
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
      label: $t("pms.opportunityinfo.reportingDepartment"),
      prop: "reportingDepartment",
      type: "tree",
      dicUrl: "/upms/organ/tree",
      props: {
        label: "name",
        value: "id",
        children: "children",
        isLeaf: "leaf"
      },
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 100,
      showWordLimit: true,
      minWidth: 120,
      rules: [
        {
          max: 100,
          message: $t("commons.lengthTips", { length: 100 })
        }
      ]
    },

    {
      label: $t("pms.opportunityinfo.reporterId"),
      prop: "reporterId",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      display: false,
      hide: true,
      maxlength: 32,
      showWordLimit: true,
      minWidth: 120,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("pms.opportunityinfo.reporterId")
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
      label: $t("pms.opportunityinfo.reporterName"),
      prop: "reporterName",
      overHidden: true,
      sortable: true,
      search: false,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 100,
      showWordLimit: true,
      minWidth: 120,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("pms.opportunityinfo.reporterName")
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
      label: $t("pms.opportunityinfo.clientUnitName"),
      prop: "clientUnitName",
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
      minWidth: 120,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("pms.opportunityinfo.clientUnitName")
          ]),
          trigger: ["blur", "change"]
        },
        {
          max: 200,
          message: $t("commons.lengthTips", { length: 200 })
        }
      ]
    },
    {
      label: $t("pms.opportunityinfo.opportunityName"),
      prop: "opportunityName",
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
      minWidth: 120,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("pms.opportunityinfo.opportunityName")
          ]),
          trigger: ["blur", "change"]
        },
        {
          max: 200,
          message: $t("commons.lengthTips", { length: 200 })
        }
      ]
    },
    {
      label: $t("pms.opportunityinfo.opportunityAmount"),
      prop: "opportunityAmount",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      minWidth: 120,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("pms.opportunityinfo.opportunityAmount")
          ]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("pms.opportunityinfo.projectType"),
      prop: "projectType",
      overHidden: true,
      sortable: true,
      search: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 50,
      showWordLimit: true,
      minWidth: 120,
      type: "select",
      dicUrl: "/upms/dict/type/project_type",
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("pms.opportunityinfo.projectType")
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
      label: $t("pms.opportunityinfo.fundingSource"),
      prop: "fundingSource",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 50,
      showWordLimit: true,
      minWidth: 120,
      type: "select",
      dicUrl: "/upms/dict/type/funding_source",
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("pms.opportunityinfo.fundingSource")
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
      label: $t("pms.opportunityinfo.customerManager"),
      prop: "customerManager",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      search: true,
      maxlength: 100,
      showWordLimit: true,
      minWidth: 120,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("pms.opportunityinfo.customerManager")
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
      label: $t("pms.opportunityinfo.projectProgress"),
      prop: "projectProgress",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      search: true,
      maxlength: 50,
      showWordLimit: true,
      minWidth: 120,
      type: "select",
      dicUrl: "/upms/dict/type/project_progress",
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("pms.opportunityinfo.projectProgress")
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
      label: $t("pms.opportunityinfo.followSituation"),
      prop: "followSituation",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 65535,
      showWordLimit: true,
      minWidth: 120,
      type: "textarea",
      minRows: 1,
      rules: [
        {
          max: 65535,
          message: $t("commons.lengthTips", { length: 65535 })
        }
      ]
    },
    {
      label: $t("pms.opportunityinfo.mainCompetitors"),
      prop: "mainCompetitors",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 65535,
      showWordLimit: true,
      minWidth: 120,
      type: "textarea",
      minRows: 1,
      rules: [
        {
          max: 65535,
          message: $t("commons.lengthTips", { length: 65535 })
        }
      ]
    },
    {
      label: $t("pms.opportunityinfo.opportunityLevel"),
      prop: "opportunityLevel",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      search: true,
      maxlength: 50,
      showWordLimit: true,
      minWidth: 120,
      type: "select",
      dicUrl: "/upms/dict/type/opportunity_level",
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("pms.opportunityinfo.opportunityLevel")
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
      label: $t("pms.opportunityinfo.isKeyProject"),
      prop: "isKeyProject",
      overHidden: true,
      sortable: true,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 10,
      showWordLimit: true,
      minWidth: 120,
      type: "select",
      dicUrl: "/upms/dict/type/yes_no",
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("pms.opportunityinfo.isKeyProject")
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
      label: $t("pms.opportunityinfo.workMeasures"),
      prop: "workMeasures",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 65535,
      showWordLimit: true,
      minWidth: 120,
      type: "textarea",
      minRows: 1,
      rules: [
        {
          max: 65535,
          message: $t("commons.lengthTips", { length: 65535 })
        }
      ]
    },
    {
      label: $t("pms.opportunityinfo.groupSupportItems"),
      prop: "groupSupportItems",
      overHidden: true,
      sortable: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: false,
      maxlength: 65535,
      showWordLimit: true,
      minWidth: 120,
      type: "textarea",
      minRows: 1,
      rules: [
        {
          max: 65535,
          message: $t("commons.lengthTips", { length: 65535 })
        }
      ]
    },
    {
      label: $t("pms.opportunityinfo.status"),
      prop: "status",
      overHidden: true,
      sortable: true,
      search: false,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: true,
      maxlength: 10,
      showWordLimit: true,
      minWidth: 120,
      type: "select",
      dicUrl: "/upms/dict/type/opportunity_status",
      rules: [
        {
          max: 10,
          message: $t("commons.lengthTips", { length: 10 })
        }
      ]
    },
    {
      label: $t("pms.opportunityinfo.id"),
      prop: "id",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      display: false,
      hide: true,
      maxlength: 32,
      showWordLimit: true,
      minWidth: 120,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("pms.opportunityinfo.id")]),
          trigger: ["blur", "change"]
        },
        {
          max: 32,
          message: $t("commons.lengthTips", { length: 32 })
        }
      ]
    },
    {
      label: $t("pms.opportunityinfo.creatorId"),
      prop: "creatorId",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      display: false,
      editDisabled: true,
      viewDisabled: true,
      hide: true,
      maxlength: 32,
      showWordLimit: true,
      minWidth: 120,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [$t("pms.opportunityinfo.creatorId")]),
          trigger: ["blur", "change"]
        },
        {
          max: 32,
          message: $t("commons.lengthTips", { length: 32 })
        }
      ]
    },
    {
      label: $t("pms.opportunityinfo.createTime"),
      prop: "createTime",
      type: "date",
      searchRange: true, //开启范围搜索
      format: "YYYY-MM-DD",
      valueFormat: "YYYY-MM-DD HH:mm:ss",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      display: false,
      editDisabled: true,
      viewDisabled: false,
      hide: true,
      search: true,
      minWidth: 120,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("pms.opportunityinfo.createTime")
          ]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("pms.opportunityinfo.updaterId"),
      prop: "updaterId",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      editDisabled: true,
      viewDisabled: false,
      hide: true,
      display: false,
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
      label: $t("pms.opportunityinfo.updateTime"),
      prop: "updateTime",
      overHidden: true,
      sortable: true,
      addDisabled: true,
      display: false,
      editDisabled: true,
      viewDisabled: false,
      hide: true,
      rules: [
        {
          required: true,
          message: $t("commons.notNull", [
            $t("pms.opportunityinfo.updateTime")
          ]),
          trigger: ["blur", "change"]
        }
      ]
    },
    {
      label: $t("pms.opportunityinfo.remark"),
      prop: "remark",
      type: "textarea",
      overHidden: true,
      sortable: true,
      search: false,
      searchRegex: true,
      addDisabled: false,
      editDisabled: false,
      viewDisabled: false,
      hide: true,
      maxlength: 65535,
      showWordLimit: true,
      minWidth: 120,
      minRows: 1,
      rules: [
        {
          max: 65535,
          message: $t("commons.lengthTips", { length: 65535 })
        }
      ]
    }
  ]
};
