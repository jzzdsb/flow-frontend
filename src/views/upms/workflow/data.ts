import { h } from "vue";
import { ElTag } from "element-plus";
import dayjs from "dayjs";
const statusDictArray = [
  {
    label: "进行中",
    value: "ACTIVE",
    type: "primary"
  },
  {
    label: "已完成",
    value: "COMPLETED",
    type: "success"
  },
  {
    label: "已挂起",
    value: "SUSPENDED",
    type: "warning"
  },
  {
    label: "被拒绝",
    value: "REJECTED",
    type: "danger"
  },
  {
    label: "进行中",
    value: "0",
    type: "primary"
  },
  {
    label: "通过",
    value: "1",
    type: "success"
  },
  {
    label: "退回",
    value: "2",
    type: "warning"
  },
  {
    label: "拒绝",
    value: "3",
    type: "danger"
  }
];
function renderStatus({ row }) {
  const status = row?.status || "0";
  const statusObj = statusDictArray.find(item => item.value === status);
  if (!statusObj) return h(ElTag, { type: "primary" }, () => "未知");
  return h(ElTag, { type: statusObj.type as any }, () => statusObj.label);
}

function formatDuration({ row }) {
  const { startTime, endTime, createTime, duration } = row;
  let milliseconds = 0;
  milliseconds = duration ?? 0;
  if (startTime) {
    milliseconds = endTime
      ? dayjs(endTime).diff(dayjs(startTime))
      : dayjs().diff(dayjs(startTime));
  }
  milliseconds = createTime ? dayjs().diff(dayjs(createTime)) : milliseconds;

  // 计算各个时间单位
  const seconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  // 计算剩余的时间
  const remainingHours = hours % 24;
  const remainingMinutes = minutes % 60;
  const remainingSeconds = seconds % 60;

  // 构建结果字符串
  let result = "";

  if (days > 0) {
    result += `${days}天`;
  }

  if (days > 0 || remainingHours > 0) {
    result += `${remainingHours}小时`;
  }

  if (days > 0 || remainingHours > 0 || remainingMinutes > 0) {
    result += `${remainingMinutes}分钟`;
  }

  // 秒始终显示，除非所有值都为0
  if (result === "" || remainingSeconds > 0) {
    result += `${remainingSeconds}秒`;
  }

  return result;
}

export const tableOption = {
  searchLabelWidth: 100,
  searchSpan: 6,
  addBtn: false,
  editBtn: false,
  delBtn: false,
  column: [
    {
      label: "流程名称",
      prop: "name",
      search: true
    },
    {
      label: "流程编码",
      prop: "code"
    },
    {
      label: "流程分组",
      prop: "groupId",
      type: "select",
      search: true,
      dicUrl: "/upms/dict/type/workflow_group"
    },
    {
      label: "流程版本",
      prop: "version",
      render: ({ row }) => {
        return h(ElTag, { type: "primary" }, () => `v${row.version}`);
      }
    },
    {
      label: "流程状态",
      prop: "enable",
      render: ({ row }) => {
        return h(
          ElTag,
          {
            type: row.enable ? "success" : "danger"
          },
          () => (!!row.enable ? "激活" : "挂起")
        );
      }
    },
    {
      label: "创建时间",
      prop: "createTime"
    },
    {
      label: "更新时间",
      prop: "updateTime"
    },
    {
      label: "备注",
      prop: "remark"
    }
  ]
};
// 待办
export const todoTableOption = {
  searchLabelWidth: 100,
  searchSpan: 6,
  addBtn: false,
  editBtn: false,
  delBtn: false,
  column: [
    {
      label: "流程编码",
      prop: "processDefinitionKey"
    },
    {
      label: "标题",
      prop: "title",
      search: true
    },
    // {
    //   label: "流程分组",
    //   prop: "groupId",
    //   type: "select",
    //   search: true,
    //   dicUrl: "/upms/dict/type/workflow_group"
    // },
    {
      label: "发起人",
      prop: "applicantName"
    },
    {
      label: "任务节点",
      prop: "taskName",
      search: true
    },
    {
      label: "状态",
      prop: "status",
      render: ({ row }) => {
        return h(ElTag, { type: "primary" }, () => row.status);
      }
    },
    {
      label: "开始时间",
      prop: "createTime"
    },
    {
      label: "耗时",
      prop: "duration",
      render: formatDuration
    }
  ]
};
// 已办
export const doneTableOption = {
  searchLabelWidth: 100,
  searchSpan: 6,
  addBtn: false,
  editBtn: false,
  delBtn: false,
  column: [
    {
      label: "流程编码",
      prop: "processDefinitionKey"
    },
    {
      label: "标题",
      prop: "title",
      search: true
    },
    // {
    //   label: "流程分组",
    //   prop: "groupId",
    //   type: "select",
    //   search: true,
    //   dicUrl: "/upms/dict/type/workflow_group"
    // },
    {
      label: "发起人",
      prop: "applicant"
    },
    {
      label: "任务节点",
      prop: "taskName",
      search: true
    },
    {
      label: "状态",
      prop: "status",
      render: renderStatus
    },
    {
      label: "开始时间",
      prop: "startTime"
    },
    {
      label: "结束时间",
      prop: "endTime"
    },
    {
      label: "耗时",
      prop: "duration",
      render: formatDuration
    }
  ]
};
// 我发起的
export const myTableOption = {
  searchLabelWidth: 100,
  searchSpan: 6,
  addBtn: false,
  editBtn: false,
  delBtn: false,
  column: [
    {
      label: "流程编码",
      prop: "processDefinitionKey"
    },
    {
      label: "标题",
      prop: "title",
      search: true
    },
    // {
    //   label: "流程分组",
    //   prop: "groupId",
    //   type: "select",
    //   search: true,
    //   dicUrl: "/upms/dict/type/workflow_group"
    // },
    {
      label: "任务节点",
      prop: "currentTaskName",
      search: true
    },
    {
      label: "状态",
      prop: "status",
      render: renderStatus
    },
    {
      label: "开始时间",
      prop: "startTime"
    },
    {
      label: "结束时间",
      prop: "endTime"
    },
    {
      label: "耗时",
      prop: "duration",
      render: formatDuration
    }
  ]
};

// 抄送我的
export const sendMeTableOption = {
  searchLabelWidth: 100,
  searchSpan: 6,
  addBtn: false,
  editBtn: false,
  delBtn: false,
  column: [
    {
      label: "流程编码",
      prop: "processDefinitionKey"
    },
    {
      label: "标题",
      prop: "title",
      search: true
    },
    {
      label: "抄送人",
      prop: "ccUserName"
    },
    {
      label: "状态",
      prop: "status",
      render: renderStatus
    },
    {
      label: "开始时间",
      prop: "processStartTime"
    },
    {
      label: "结束时间",
      prop: "processEndTime"
    }
  ]
};

export { renderStatus, formatDuration };

