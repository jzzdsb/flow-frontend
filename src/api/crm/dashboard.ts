/*
 * @Author: vic
 * @Date: 2025-07-17 17:46:52
 * @LastEditors: vic
 * @LastEditTime: 2025-08-21 17:16:39
 * @Description:
 */
import { http } from "@/utils/http";

// 获取每周商机统计数据
function getWeeklyOpportunityStats(query?: any) {
  return http.request<WeeklyOpportunityStatsResponse>(
    "get",
    "/crm/dashboard/weeklyOpportunityStats",
    {
      params: query
    }
  );
}

// 获取商机综合统计数据（包含全量、部门、分级统计）
function getComprehensiveOpportunityStats(query?: any) {
  return http.request<ComprehensiveOpportunityStatsResponse>(
    "get",
    "/crm/dashboard/comprehensiveOpportunityStats",
    {
      params: query
    }
  );
}

// 获取合同按移交市场部时间维度统计数据
function getContractHandoverTimeStats(query?: any) {
  return http.request<ContractHandoverTimeStatsResponse>(
    "get",
    "/crm/dashboard/contractHandoverTimeStats",
    {
      params: query
    }
  );
}

// 获取合同综合统计数据（包含全量、部门统计）
function getComprehensiveContractStats(query?: any) {
  return http.request<ComprehensiveContractStatsResponse>(
    "get",
    "/crm/dashboard/comprehensiveContractStats",
    {
      params: query
    }
  );
}

// 获取今年实时签约数据统计
function getCurrentYearContractStats(query?: any) {
  return http.request<CurrentYearContractStatsResponse>(
    "get",
    "/crm/dashboard/currentYearContractStats",
    {
      params: query
    }
  );
}
/**
 * 统计未拜访客户
 * @returns
 */
function getCustomerVisitStatistics() {
  return http.request<RespVO>("get", "/crm/customervisittracking/statistics");
}

export {
  getWeeklyOpportunityStats,
  getComprehensiveOpportunityStats,
  getContractHandoverTimeStats,
  getComprehensiveContractStats,
  getCurrentYearContractStats,
  getCustomerVisitStatistics
};

export interface WeeklyOpportunityStatsResponse {
  code: number;
  msg: string;
  data: {
    weeklyStats: Array<{
      week: string; // 周期，如 "2024-W01"
      weekRange: string; // 周期范围，如 "2024-01-01 至 2024-01-07"
      count: number; // 商机数量
      amount: number; // 商机金额（万元）
    }>;
    totalWeeks: number; // 统计周数
    avgWeeklyCount: number; // 平均每周商机数量
    avgWeeklyAmount: number; // 平均每周商机金额
  };
  ok: boolean;
}

/**
 * 综合商机统计接口返回数据类型
 */
export interface ComprehensiveOpportunityStatsResponse {
  code: number;
  msg: string;
  data: {
    // 全量统计
    totalStats: {
      totalCount: number;
      totalAmount: number;
      activeCount: number; // 活跃商机数量
      closedCount: number; // 已关闭商机数量
    };
    // 部门统计
    departmentStats: Array<{
      departmentName: string;
      count: number;
      amount: number;
      percentage: number; // 占比
    }>;
    // 分级统计
    levelStats: Array<{
      levelName: string; // 确定能够实现、努力能够实现、不确定能够实现
      count: number;
      amount: number;
      percentage: number; // 占比
    }>;
  };
  ok: boolean;
}

/**
 * 合同移交时间维度统计接口返回数据类型
 */
export interface ContractHandoverTimeStatsResponse {
  code: number;
  msg: string;
  data: {
    // 按时间维度统计
    weeklyStats: Array<{
      week: string; // 周期，如 "2024-W01"
      weekRange: string; // 周期范围，如 "2024-01-01 至 2024-01-07"
      count: number; // 合同数量
      amount: number; // 合同金额（万元）
      departmentStats: Array<{
        // 该周期内各部门统计
        departmentName: string;
        count: number;
        amount: number;
      }>;
    }>;
    monthlyStats: Array<{
      month: string; // 月份，如 "2024-01"
      monthRange: string; // 月份范围，如 "2024年1月"
      count: number;
      amount: number;
      departmentStats: Array<{
        departmentName: string;
        count: number;
        amount: number;
      }>;
    }>;
    quarterlyStats: Array<{
      quarter: string; // 季度，如 "2024-Q1"
      quarterRange: string; // 季度范围，如 "2024年第1季度"
      count: number;
      amount: number;
      departmentStats: Array<{
        departmentName: string;
        count: number;
        amount: number;
      }>;
    }>;
    totalStats: {
      totalWeeks: number;
      totalMonths: number;
      totalQuarters: number;
      avgWeeklyCount: number;
      avgWeeklyAmount: number;
      avgMonthlyCount: number;
      avgMonthlyAmount: number;
      avgQuarterlyCount: number;
      avgQuarterlyAmount: number;
    };
  };
  ok: boolean;
}

/**
 * 综合合同统计接口返回数据类型
 */
export interface ComprehensiveContractStatsResponse {
  code: number;
  msg: string;
  data: {
    // 全量统计
    totalStats: {
      totalCount: number;
      totalAmount: number;
      signedCount: number; // 已签署合同数量
      executingCount: number; // 执行中合同数量
      completedCount: number; // 已完成合同数量
    };
    // 部门统计
    departmentStats: Array<{
      departmentName: string;
      count: number;
      amount: number;
      percentage: number; // 占比
      signedCount: number; // 已签署数量
      executingCount: number; // 执行中数量
      completedCount: number; // 已完成数量
    }>;
    // 合同状态统计
    statusStats: Array<{
      statusName: string; // 合同状态
      count: number;
      amount: number;
      percentage: number;
    }>;
  };
  ok: boolean;
}

/**
 * 今年实时签约数据统计接口返回数据类型
 */
export interface CurrentYearContractStatsResponse {
  code: number;
  msg: string;
  data: {
    // 今年总体统计
    yearlyTotal: {
      totalCount: number;
      totalAmount: number;
      avgMonthlyCount: number;
      avgMonthlyAmount: number;
      currentMonth: string; // 当前月份
      currentMonthCount: number; // 当月签约数量
      currentMonthAmount: number; // 当月签约金额
    };
    // 各部门今年签约数据
    departmentYearlyStats: Array<{
      departmentName: string;
      yearlyCount: number; // 今年签约数量
      yearlyAmount: number; // 今年签约金额
      currentMonthCount: number; // 当月签约数量
      currentMonthAmount: number; // 当月签约金额
      lastMonthCount: number; // 上月签约数量
      lastMonthAmount: number; // 上月签约金额
      growthRate: number; // 环比增长率
      yearlyTarget?: number; // 年度目标（如果有）
      completionRate?: number; // 完成率（如果有年度目标）
    }>;
    // 月度趋势数据
    monthlyTrend: Array<{
      month: string; // 月份，如 "2024-01"
      monthName: string; // 月份名称，如 "1月"
      count: number;
      amount: number;
      cumulativeCount: number; // 累计数量
      cumulativeAmount: number; // 累计金额
    }>;
  };
  ok: boolean;
}
