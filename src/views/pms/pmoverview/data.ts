import { ElProgress } from "element-plus";
import { h } from "vue";

export interface RowVo {
  id: number; // 项目id
  name: string; // 项目名称
  code: string; // 项目编码
  userUnit: string; // 用户单位
  projectTopType: string; // 项目大类
  projectType: string; // 项目类型
  projectLevel: string; // 项目级别
  progress: number; // 整体进度
  projectMage: string; // 项目经理
  projectStage: string; // 项目阶段
  projectStatus: string; // 项目状态
  projectYear: string; // 项目年份
  relatedCustomer: string; // 相关客户
}

export const tableColumns = [
  {
    prop: "name",
    label: "项目名称",
    search: true
  },
  {
    prop: "code",
    label: "项目编码"
  },
  {
    prop: "userUnit",
    label: "用户单位"
  },
  {
    prop: "projectTopType",
    label: "项目大类"
  },
  {
    prop: "projectType",
    label: "项目类型"
  },
  {
    prop: "projectLevel",
    label: "项目级别"
  },
  {
    prop: "progress",
    label: "整体进度",
    render: ({ row }) => {
      return h(ElProgress, {
        percentage: row.progress
      });
    }
  },
  {
    prop: "projectMage",
    label: "项目经理"
  },
  {
    prop: "projectStage",
    label: "项目阶段"
  },
  {
    prop: "projectStatus",
    label: "项目状态"
  },
  {
    prop: "projectYear",
    label: "项目年份"
  }
];

export const tableData: RowVo[] = [
  {
    id: 10001,
    name: "项目1",
    code: "001",
    userUnit: "用户单位1",
    projectTopType: "项目大类1",
    projectType: "项目类型1",
    projectLevel: "项目级别1",
    progress: 20,
    projectMage: "项目经理1",
    projectStage: "项目阶段1",
    projectStatus: "项目状态1",
    projectYear: "项目年份1",
    relatedCustomer: "相关客户1"
  }
];
