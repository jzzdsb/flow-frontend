import { ElProgress } from "element-plus";
import { h, type ShallowRef } from "vue";
import dayjs from "dayjs";
import * as echarts from "echarts";

export interface TaskVO {
  id: number;
  taskName: string;
  priority: string;
  startTime: string;
  progress: number;
  milestone: string;
  status: string;
}
export interface ApprovalVO {
  id: number;
  title: string;
  createBy: string;
  acceptanceDate: string;
}
// 项目任务列配置
export const taskColumns = [
  { label: "任务名称", prop: "taskName" },
  { label: "优先级", prop: "priority" },
  { label: "计划开始日期", prop: "startTime" },
  {
    label: "进度",
    prop: "progress",
    render: ({ row }) => {
      return h(ElProgress, {
        percentage: row.progress,
        status: row.status === "1" ? "success" : "exception"
      });
    }
  },
  { label: "里程碑", prop: "milestone" },
  { label: "状态", prop: "status" }
];
// 项目任务数据
export const taskData = [
  {
    id: 10001,
    taskName: "用户需求收集分析",
    priority: "高",
    startTime: "2025-6-21",
    progress: 28,
    milestone: "需求调研",
    status: "1"
  },
  {
    id: 10002,
    taskName: "流程梳理与确认",
    priority: "低",
    startTime: "2025-6-21",
    progress: 28,
    milestone: "流程确认",
    status: "2"
  },
  {
    id: 10003,
    taskName: "用户需求收集分析",
    priority: "高",
    startTime: "2025-6-21",
    progress: 28,
    milestone: "需求调研",
    status: "1"
  },
  {
    id: 10004,
    taskName: "流程梳理与确认",
    priority: "低",
    startTime: "2025-6-21",
    progress: 28,
    milestone: "流程确认",
    status: "2"
  },
  {
    id: 10005,
    taskName: "用户需求收集分析",
    priority: "高",
    startTime: "2025-6-21",
    progress: 28,
    milestone: "需求调研",
    status: "1"
  }
];

// 流程审批列配置
export const approvalColumns = [
  { label: "标题", prop: "title" },
  { label: "创建人", prop: "createBy" },
  { label: "接受日期", prop: "acceptanceDate" }
];
// 流程审批数据
export const approvalData = [
  {
    id: 10001,
    title: "Test1",
    createBy: "Develop",
    acceptanceDate: "2025-08-30"
  },
  {
    id: 10002,
    title: "Test2",
    createBy: "Develop",
    acceptanceDate: "2025-08-30"
  },
  {
    id: 10003,
    title: "Test3",
    createBy: "Develop",
    acceptanceDate: "2025-08-30"
  }
];
// 项目列表
export interface ProjectVO {
  id: number;
  // 名称
  name: string;
  // 用户单位
  userUnit: string;
  // 类型
  type: string;
  // 阶段
  stage: string;
  // 状态
  status: string;
  // 进度
  progress: number;
  // 预算
  budget: number;
  // 成本
  cost: number;
}
export const projectColumns = [
  { label: "项目名称", prop: "name" },
  { label: "用户单位", prop: "userUnit" },
  { label: "项目类型", prop: "type" },
  { label: "项目阶段", prop: "stage" },
  { label: "项目状态", prop: "status" },
  {
    label: "项目进度",
    prop: "progress",
    render: ({ row }) => {
      return h(ElProgress, {
        percentage: row.progress
      });
    }
  },
  { label: "项目预算(万元)", prop: "budget" },
  { label: "项目成本(万元)", prop: "cost" }
];
export const projectData: ProjectVO[] = [
  {
    id: 10001,
    name: "智慧城市大数据平台",
    userUnit: "深蓝市政府",
    type: "软件项目",
    stage: "完成验收",
    status: "正常",
    progress: 98,
    budget: 500,
    cost: 200
  }
];
// 风险预警
export const riskColumns = [
  { label: "风险描述", prop: "riskName" },
  { label: "上报时间", prop: "reportDate" },
  {
    label: "处理期限",
    prop: "deadline",
    render: ({ row }) => {
      return h(
        "span",
        {
          style: {
            color: dayjs(row.deadline).isBefore(dayjs()) ? "#ff0000" : "#000000"
          }
        },
        row.deadline
      );
    }
  }
];
export const riskData = [
  {
    id: 10001,
    riskName: "项目进度延误",
    reportDate: "2025-08-30",
    deadline: "2025-08-31"
  },
  {
    id: 10002,
    riskName: "项目成本超支",
    reportDate: "2025-08-30",
    deadline: "2025-09-4"
  },
  {
    id: 10003,
    riskName: "项目进度延误",
    reportDate: "2025-08-30",
    deadline: "2025-08-31"
  }
];
// 统计分析
export function usePieChart(domRef: Readonly<ShallowRef<HTMLElement | null>>) {
  const pieOption = {
    tooltip: {
      trigger: "item",
      formatter: "{b}: {c} ({d}%)"
    },
    legend: {
      show: false,
      orient: "vertical",
      right: 10,
      top: "center",
      data: ["市场经营类", "研发类", "内部信息化", "自主投资类"]
    },
    series: [
      {
        name: "项目类型分布",
        type: "pie",
        radius: ["40%", "70%"],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: "#fff",
          borderWidth: 2
        },
        label: {
          show: true,
          formatter: "{b}: {d}%\n{c}",
          lineHeight: 20
        },
        emphasis: {
          label: {
            show: true,
            fontSize: "16",
            fontWeight: "bold"
          }
        },
        labelLine: {
          show: true
        },
        data: [
          { value: 38, name: "市场经营类" },
          { value: 51, name: "研发类" },
          { value: 65, name: "内部信息化" },
          { value: 104, name: "自主投资类" }
        ],
        color: ["#5B8FF9", "#5AD8A6", "#5D7092", "#F6BD16"]
      }
    ]
  };
  const pieChart = echarts.init(domRef.value);
  pieChart.setOption(pieOption);
  window.addEventListener("resize", () => {
    pieChart.resize();
  });
}

export function useLineChart(domRef: Readonly<ShallowRef<HTMLElement | null>>) {
  const lineOption = {
    // 标题配置
    title: {
      show: false
    },
    // 提示框配置
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "cross",
        label: {
          backgroundColor: "#6a7985"
        }
      }
    },
    legend: {
      show: true,
      top: "top",
      data: ["回款金额"]
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true
    },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: [
        "2025-01",
        "2025-02",
        "2025-03",
        "2025-04",
        "2025-05",
        "2025-06",
        "2025-07"
      ]
    },
    yAxis: {
      type: "value"
    },
    series: [
      {
        name: "回款金额",
        type: "line",
        stack: "总量",
        smooth: true, // 平滑曲线
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "rgba(191,221,254,1)"
            },
            {
              offset: 1,
              color: "rgba(191,221,254,0)"
            }
          ])
        },
        emphasis: {
          focus: "series"
        },
        color: ["#00CCFF"],
        data: [120, 132, 101, 134, 90, 230, 210]
      }
    ]
  };
  const lineChart = echarts.init(domRef.value);
  lineChart.setOption(lineOption);
  window.addEventListener("resize", () => {
    lineChart.resize();
  });
}
