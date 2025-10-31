<!--
 * @Author: vic
 * @Date: 2025-08-08 15:29:01
 * @LastEditors: vic
 * @LastEditTime: 2025-10-16 15:53:51
 * @Description: CRM商机展示统计页面
-->
<template>
  <div class="opportunity-dashboard">
    <basic-container>
      <!-- 页面标题 -->
      <div class="dashboard-header">
        <div class="header-controls">
          <el-segmented
            v-model="activeTab"
            :options="tabOptions"
            size="large"
          />
          <div class="time-filter">
            <el-date-picker
              v-model="dateRange"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              format="YYYY-MM-DD"
              value-format="YYYY-MM-DD HH:mm:ss"
              @change="handleDateChange"
            />
            <el-button type="primary" @click="refreshData">刷新数据</el-button>
          </div>
        </div>
      </div>

      <!-- 商机统计内容 -->
      <div v-show="activeTab === 'opportunity'" class="stats-content">
        <!-- 商机统计卡片区域 -->
        <el-row :gutter="20" class="stats-cards">
          <!-- 全量商机统计 -->
          <el-col :span="6">
            <el-card class="stats-card total-stats opportunity-stats">
              <div class="card-header">
                <span class="card-title">全量商机统计</span>
                <el-icon class="card-icon">
                  <DataAnalysis />
                </el-icon>
              </div>
              <div class="stats-content">
                <div class="main-stat">
                  <span class="stat-number">{{ totalStats.totalCount }}</span>
                  <span class="stat-label">总商机数</span>
                </div>
                <div class="sub-stats">
                  <div class="sub-stat">
                    <span class="sub-number">{{
                      formatAmount(totalStats.totalAmount)
                    }}</span>
                    <span class="sub-label">总金额(万元)</span>
                  </div>
                  <div class="sub-stat">
                    <span class="sub-number">{{ totalStats.activeCount }}</span>
                    <span class="sub-label">活跃商机</span>
                  </div>
                  <div class="sub-stat">
                    <span class="sub-number">{{ totalStats.closedCount }}</span>
                    <span class="sub-label">已关闭</span>
                  </div>
                </div>
              </div>
            </el-card>
          </el-col>

          <!-- 每周统计概览 -->
          <el-col :span="6">
            <el-card class="stats-card weekly-stats opportunity-stats">
              <div class="card-header">
                <span class="card-title">每周统计概览</span>
                <el-icon class="card-icon">
                  <TrendCharts />
                </el-icon>
              </div>
              <div class="stats-content">
                <div class="main-stat">
                  <span class="stat-number">{{
                    weeklyOverview.avgWeeklyCount
                  }}</span>
                  <span class="stat-label">周均商机数</span>
                </div>
                <div class="sub-stats">
                  <div class="sub-stat">
                    <span class="sub-number">{{
                      formatAmount(weeklyOverview.avgWeeklyAmount)
                    }}</span>
                    <span class="sub-label">周均金额(万元)</span>
                  </div>
                  <div class="sub-stat">
                    <span class="sub-number">{{
                      weeklyOverview.totalWeeks
                    }}</span>
                    <span class="sub-label">统计周数</span>
                  </div>
                </div>
              </div>
            </el-card>
          </el-col>

          <!-- 部门统计概览 -->
          <el-col :span="6">
            <el-card class="stats-card department-stats opportunity-stats">
              <div class="card-header">
                <span class="card-title">部门统计概览</span>
                <el-icon class="card-icon">
                  <OfficeBuilding />
                </el-icon>
              </div>
              <div class="stats-content">
                <div class="main-stat">
                  <span class="stat-number">{{ departmentStats.length }}</span>
                  <span class="stat-label">参与部门数</span>
                </div>
                <div class="sub-stats">
                  <div v-if="topDepartment" class="sub-stat">
                    <span class="sub-number">{{ topDepartment.count }}</span>
                    <span class="sub-label">{{
                      topDepartment.departmentName
                    }}</span>
                  </div>
                </div>
              </div>
            </el-card>
          </el-col>

          <!-- 分级统计概览 -->
          <el-col :span="6">
            <el-card class="stats-card level-stats opportunity-stats">
              <div class="card-header">
                <span class="card-title">分级统计概览</span>
                <el-icon class="card-icon">
                  <Histogram />
                </el-icon>
              </div>
              <div class="stats-content">
                <div class="main-stat">
                  <span class="stat-number">{{ levelStats.length }}</span>
                  <span class="stat-label">分级类型数</span>
                </div>
                <div class="sub-stats">
                  <div v-if="topLevel" class="sub-stat">
                    <span class="sub-number">{{ topLevel.count }}</span>
                    <span class="sub-label">{{ topLevel.levelName }}</span>
                  </div>
                </div>
              </div>
            </el-card>
          </el-col>
        </el-row>

        <!-- 商机图表展示区域 -->
        <el-row :gutter="20" class="charts-section">
          <!-- 每周商机上报趋势 -->
          <el-col :span="12">
            <el-card class="chart-card">
              <template #header>
                <div class="chart-header">
                  <span>每周商机上报趋势</span>
                  <el-button-group size="small">
                    <el-button
                      :type="weeklyChartType === 'count' ? 'primary' : ''"
                      @click="weeklyChartType = 'count'"
                    >
                      数量
                    </el-button>
                    <el-button
                      :type="weeklyChartType === 'amount' ? 'primary' : ''"
                      @click="weeklyChartType = 'amount'"
                    >
                      金额
                    </el-button>
                  </el-button-group>
                </div>
              </template>
              <div ref="weeklyChart" class="chart-container" />
            </el-card>
          </el-col>

          <!-- 各部门商机分布 -->
          <el-col :span="12">
            <el-card class="chart-card">
              <template #header>
                <div class="chart-header">
                  <span>各部门商机分布</span>
                  <el-button-group size="small">
                    <el-button
                      :type="departmentChartType === 'count' ? 'primary' : ''"
                      @click="departmentChartType = 'count'"
                    >
                      数量
                    </el-button>
                    <el-button
                      :type="departmentChartType === 'amount' ? 'primary' : ''"
                      @click="departmentChartType = 'amount'"
                    >
                      金额
                    </el-button>
                  </el-button-group>
                </div>
              </template>
              <div ref="departmentChart" class="chart-container" />
            </el-card>
          </el-col>
        </el-row>

        <el-row :gutter="20" class="charts-section">
          <!-- 商机分级分布 -->
          <el-col :span="12">
            <el-card class="chart-card">
              <template #header>
                <div class="chart-header">
                  <span>商机分级分布</span>
                  <el-button-group size="small">
                    <el-button
                      :type="levelChartType === 'count' ? 'primary' : ''"
                      @click="levelChartType = 'count'"
                    >
                      数量
                    </el-button>
                    <el-button
                      :type="levelChartType === 'amount' ? 'primary' : ''"
                      @click="levelChartType = 'amount'"
                    >
                      金额
                    </el-button>
                  </el-button-group>
                </div>
              </template>
              <div ref="levelChart" class="chart-container" />
            </el-card>
          </el-col>

          <!-- 统计数据详情 -->
          <el-col :span="12">
            <el-card class="chart-card">
              <template #header>
                <div class="chart-header">
                  <span>统计数据详情</span>
                  <el-button-group>
                    <el-button
                      :type="tableType === 'department' ? 'primary' : ''"
                      @click="tableType = 'department'"
                    >
                      部门统计
                    </el-button>
                    <el-button
                      :type="tableType === 'level' ? 'primary' : ''"
                      @click="tableType = 'level'"
                    >
                      分级统计
                    </el-button>
                  </el-button-group>
                </div>
              </template>
              <div class="table-container">
                <!-- 部门统计表格 -->
                <el-table
                  v-if="tableType === 'department'"
                  :data="departmentStats"
                  height="300"
                >
                  <el-table-column
                    prop="departmentName"
                    label="部门"
                    width="140"
                  />
                  <el-table-column prop="count" label="数量" width="80" />
                  <el-table-column prop="amount" label="金额(万元)" width="120">
                    <template #default="{ row }">
                      {{ formatAmount(row.amount) }}
                    </template>
                  </el-table-column>
                  <el-table-column prop="percentage" label="占比" width="80">
                    <template #default="{ row }">
                      {{ (row.percentage || 0).toFixed(1) }}%
                    </template>
                  </el-table-column>
                </el-table>

                <!-- 分级统计表格 -->
                <el-table
                  v-if="tableType === 'level'"
                  :data="levelStats"
                  height="300"
                >
                  <el-table-column prop="levelName" label="分级" width="140" />
                  <el-table-column prop="count" label="数量" width="80" />
                  <el-table-column prop="amount" label="金额(万元)" width="120">
                    <template #default="{ row }">
                      {{ formatAmount(row.amount) }}
                    </template>
                  </el-table-column>
                  <el-table-column prop="percentage" label="占比" width="80">
                    <template #default="{ row }">
                      {{ (row.percentage || 0).toFixed(1) }}%
                    </template>
                  </el-table-column>
                </el-table>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </div>

      <!-- 合同统计内容 -->
      <div v-show="activeTab === 'contract'" class="stats-content">
        <!-- 合同统计卡片区域 -->
        <el-row :gutter="20" class="stats-cards">
          <!-- 全量合同统计 -->
          <el-col :span="6">
            <el-card class="stats-card total-stats contract-stats">
              <div class="card-header">
                <span class="card-title">全量合同统计</span>
                <el-icon class="card-icon">
                  <Document />
                </el-icon>
              </div>
              <div class="stats-content">
                <div class="main-stat">
                  <span class="stat-number">{{
                    contractTotalStats.totalCount
                  }}</span>
                  <span class="stat-label">总合同数</span>
                </div>
                <div class="sub-stats">
                  <div class="sub-stat">
                    <span class="sub-number">{{
                      formatAmount(contractTotalStats.totalAmount)
                    }}</span>
                    <span class="sub-label">总金额(万元)</span>
                  </div>
                </div>
              </div>
            </el-card>
          </el-col>

          <!-- 时间维度统计概览 -->
          <el-col :span="6">
            <el-card class="stats-card time-stats contract-stats">
              <div class="card-header">
                <span class="card-title">时间维度统计</span>
                <el-icon class="card-icon">
                  <Calendar />
                </el-icon>
              </div>
              <div class="stats-content">
                <div class="main-stat">
                  <span class="stat-number">{{
                    contractTimeOverview.avgMonthlyCount
                  }}</span>
                  <span class="stat-label">月均合同数</span>
                </div>
                <div class="sub-stats">
                  <div class="sub-stat">
                    <span class="sub-number">{{
                      formatAmount(contractTimeOverview?.avgMonthlyAmount || 0)
                    }}</span>
                    <span class="sub-label">月均金额(万元)</span>
                  </div>
                  <div class="sub-stat">
                    <span class="sub-number">{{
                      contractTimeOverview?.totalMonths || 0
                    }}</span>
                    <span class="sub-label">统计月数</span>
                  </div>
                </div>
              </div>
            </el-card>
          </el-col>

          <!-- 部门统计概览 -->
          <el-col :span="6">
            <el-card class="stats-card department-stats contract-stats">
              <div class="card-header">
                <span class="card-title">部门统计概览</span>
                <el-icon class="card-icon">
                  <OfficeBuilding />
                </el-icon>
              </div>
              <div class="stats-content">
                <div class="main-stat">
                  <span class="stat-number">{{
                    contractDepartmentStats.length
                  }}</span>
                  <span class="stat-label">参与部门数</span>
                </div>
                <div class="sub-stats">
                  <div v-if="topContractDepartment" class="sub-stat">
                    <span class="sub-number">{{
                      topContractDepartment.count
                    }}</span>
                    <span class="sub-label">{{
                      topContractDepartment.departmentName
                    }}</span>
                  </div>
                </div>
              </div>
            </el-card>
          </el-col>

          <!-- 今年实时统计 -->
          <el-col :span="6">
            <el-card class="stats-card realtime-stats contract-stats">
              <div class="card-header">
                <span class="card-title">今年实时统计</span>
                <el-icon class="card-icon">
                  <TrendCharts />
                </el-icon>
              </div>
              <div class="stats-content">
                <div class="main-stat">
                  <span class="stat-number">{{
                    currentYearStats.yearlyTotal.totalCount
                  }}</span>
                  <span class="stat-label">今年签约数</span>
                </div>
                <div class="sub-stats">
                  <div class="sub-stat">
                    <span class="sub-number">{{
                      formatAmount(currentYearStats.yearlyTotal.totalAmount)
                    }}</span>
                    <span class="sub-label">今年金额(万元)</span>
                  </div>
                  <div class="sub-stat">
                    <span class="sub-number">{{
                      currentYearStats.yearlyTotal.currentMonthCount
                    }}</span>
                    <span class="sub-label">本月签约</span>
                  </div>
                </div>
              </div>
            </el-card>
          </el-col>
        </el-row>

        <!-- 合同图表展示区域 -->
        <el-row :gutter="20" class="charts-section">
          <!-- 移交时间趋势图 -->
          <el-col :span="12">
            <el-card class="chart-card">
              <template #header>
                <div class="chart-header">
                  <span>移交市场部时间趋势</span>
                  <div class="chart-controls">
                    <el-button-group size="small">
                      <el-button
                        :type="contractTimeType === 'weekly' ? 'primary' : ''"
                        @click="contractTimeType = 'weekly'"
                      >
                        每周
                      </el-button>
                      <el-button
                        :type="contractTimeType === 'monthly' ? 'primary' : ''"
                        @click="contractTimeType = 'monthly'"
                      >
                        每月
                      </el-button>
                      <el-button
                        :type="
                          contractTimeType === 'quarterly' ? 'primary' : ''
                        "
                        @click="contractTimeType = 'quarterly'"
                      >
                        每季度
                      </el-button>
                    </el-button-group>
                    <el-button-group size="small">
                      <el-button
                        :type="
                          contractTimeChartType === 'count' ? 'primary' : ''
                        "
                        @click="contractTimeChartType = 'count'"
                      >
                        数量
                      </el-button>
                      <el-button
                        :type="
                          contractTimeChartType === 'amount' ? 'primary' : ''
                        "
                        @click="contractTimeChartType = 'amount'"
                      >
                        金额
                      </el-button>
                    </el-button-group>
                  </div>
                </div>
              </template>
              <div ref="contractTimeChart" class="chart-container" />
            </el-card>
          </el-col>

          <!-- 部门合同分布图 -->
          <el-col :span="12">
            <el-card class="chart-card">
              <template #header>
                <div class="chart-header">
                  <span>各部门合同分布</span>
                  <el-button-group size="small">
                    <el-button
                      :type="
                        contractDepartmentChartType === 'count' ? 'primary' : ''
                      "
                      @click="contractDepartmentChartType = 'count'"
                    >
                      数量
                    </el-button>
                    <el-button
                      :type="
                        contractDepartmentChartType === 'amount'
                          ? 'primary'
                          : ''
                      "
                      @click="contractDepartmentChartType = 'amount'"
                    >
                      金额
                    </el-button>
                  </el-button-group>
                </div>
              </template>
              <div ref="contractDepartmentChart" class="chart-container" />
            </el-card>
          </el-col>
        </el-row>

        <el-row :gutter="20" class="charts-section">
          <!-- 今年各部门签约数据 -->
          <el-col :span="12">
            <el-card class="chart-card">
              <template #header>
                <div class="chart-header">
                  <span>今年各部门签约数据</span>
                  <el-button-group size="small">
                    <el-button
                      :type="
                        yearlyDepartmentChartType === 'count' ? 'primary' : ''
                      "
                      @click="yearlyDepartmentChartType = 'count'"
                    >
                      数量
                    </el-button>
                    <el-button
                      :type="
                        yearlyDepartmentChartType === 'amount' ? 'primary' : ''
                      "
                      @click="yearlyDepartmentChartType = 'amount'"
                    >
                      金额
                    </el-button>
                  </el-button-group>
                </div>
              </template>
              <div ref="yearlyDepartmentChart" class="chart-container" />
            </el-card>
          </el-col>

          <!-- 详细数据表格 -->
          <el-col :span="12">
            <el-card class="chart-card">
              <template #header>
                <div class="chart-header">
                  <span>合同统计数据详情</span>
                  <el-button-group>
                    <el-button
                      :type="
                        contractTableType === 'department' ? 'primary' : ''
                      "
                      @click="contractTableType = 'department'"
                    >
                      部门统计
                    </el-button>
                    <el-button
                      :type="contractTableType === 'yearly' ? 'primary' : ''"
                      @click="contractTableType = 'yearly'"
                    >
                      今年数据
                    </el-button>
                  </el-button-group>
                </div>
              </template>
              <div class="table-container">
                <!-- 部门统计表格 -->
                <el-table
                  v-if="contractTableType === 'department'"
                  :data="contractDepartmentStats"
                  height="300"
                >
                  <el-table-column
                    prop="departmentName"
                    label="部门"
                    width="140"
                  />
                  <el-table-column prop="count" label="数量" width="80" />
                  <el-table-column prop="amount" label="金额(万元)" width="120">
                    <template #default="{ row }">
                      {{ formatAmount(row.amount) }}
                    </template>
                  </el-table-column>
                  <el-table-column prop="percentage" label="占比" width="80">
                    <template #default="{ row }">
                      {{ (row.percentage || 0).toFixed(1) }}%
                    </template>
                  </el-table-column>
                </el-table>

                <!-- 今年数据表格 -->
                <el-table
                  v-if="contractTableType === 'yearly'"
                  :data="currentYearStats.departmentYearlyStats"
                  height="300"
                >
                  <el-table-column
                    prop="departmentName"
                    label="部门"
                    width="120"
                  />
                  <el-table-column
                    prop="yearlyCount"
                    label="今年数量"
                    width="90"
                  />
                  <el-table-column
                    prop="yearlyAmount"
                    label="今年金额(万元)"
                    width="120"
                  >
                    <template #default="{ row }">
                      {{ formatAmount(row.yearlyAmount) }}
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="currentMonthCount"
                    label="本月数量"
                    width="90"
                  />
                  <el-table-column
                    prop="growthRate"
                    label="环比增长"
                    width="90"
                  >
                    <template #default="{ row }">
                      <span
                        :class="{
                          'growth-positive': (row.growthRate || 0) > 0,
                          'growth-negative': (row.growthRate || 0) < 0
                        }"
                      >
                        {{ (row.growthRate || 0) > 0 ? "+" : ""
                        }}{{ (row.growthRate || 0).toFixed(1) }}%
                      </span>
                    </template>
                  </el-table-column>
                </el-table>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </div>

      <el-dialog v-model="openCustomer" title="未拜访客户数量统计" width="600">
        <el-card>
          <el-row>
            <el-col v-for="card in customerCard" :key="card.key" :span="8">
              <div
                class="flex flex-col items-center cursor-pointer"
                :style="{ color: card.color }"
                @click="toCustomer(card.key)"
              >
                <span>{{ card.label }}</span>
                <span class="text-2xl">
                  {{ card.value }}
                </span>
              </div>
            </el-col>
          </el-row>
        </el-card>
        <template #footer>
          <el-space>
            <el-button
              icon="el-icon-close"
              type="danger"
              size="small"
              @click="openCustomer = false"
            >
              关闭
            </el-button>
            <router-link to="/crm/customermanager/customerinfo">
              <el-button size="small" icon="el-icon-view" type="primary">
                详情
              </el-button>
            </router-link>
          </el-space>
        </template>
      </el-dialog>
    </basic-container>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive, onMounted, nextTick, computed, watch } from "vue";
import { ElMessage } from "element-plus";
import {
  DataAnalysis,
  TrendCharts,
  OfficeBuilding,
  Histogram,
  Document,
  Calendar
} from "@element-plus/icons-vue";
import * as echarts from "echarts";
import {
  getWeeklyOpportunityStats,
  getComprehensiveOpportunityStats,
  getContractHandoverTimeStats,
  getComprehensiveContractStats,
  getCurrentYearContractStats,
  getCustomerVisitStatistics
} from "@/api/crm/dashboard";
// 新增：导入字典工具函数和API
import { getDictLabel } from "@/utils/dict";
import { remote } from "@/api/upms/dict"; // 保留，用于商机分级字典
// 新增：导入机构API
import { getList } from "@/api/upms/organ";
import { useRouter } from "vue-router";
// 响应式数据
// 修改dateRange的初始化，修复TypeScript类型错误
const dateRange = ref<[string, string]>(["", ""]);
const loading = ref(false);

// 新增：标签页控制
const activeTab = ref("opportunity");
const tabOptions = [
  { label: "商机统计", value: "opportunity" },
  { label: "合同统计", value: "contract" }
];

// 新增：部门数据（从机构接口获取）
const departmentDict = ref<any[]>([]);

// 分级字典数据（继续使用字典系统）
const levelDict = ref<any[]>([]);

// 统计数据
const totalStats = reactive({
  totalCount: 0,
  totalAmount: 0,
  activeCount: 0,
  closedCount: 0
});

const weeklyOverview = reactive({
  totalWeeks: 0,
  avgWeeklyCount: 0,
  avgWeeklyAmount: 0
});

const weeklyStats = ref<any[]>([]);
const departmentStats = ref<any[]>([]);
const levelStats = ref<any[]>([]);

// 新增：合同统计数据
const contractTotalStats = reactive({
  totalCount: 0,
  totalAmount: 0,
  signedCount: 0,
  executingCount: 0
});

const contractTimeOverview = reactive({
  avgMonthlyCount: 0,
  avgMonthlyAmount: 0,
  totalMonths: 0
});

const contractTimeStats = ref<any[]>([]);
const contractDepartmentStats = ref<any[]>([]);
const currentYearStats = reactive({
  yearlyTotal: {
    totalCount: 0,
    totalAmount: 0,
    currentMonthCount: 0
  },
  departmentYearlyStats: [] as any[]
});

// 图表类型控制
const weeklyChartType = ref("count");
const departmentChartType = ref("count");
const levelChartType = ref("count");
const tableType = ref("department");

// 新增：合同图表类型控制
const contractTimeType = ref("weekly");
const contractTimeChartType = ref("count");
const contractDepartmentChartType = ref("count");
const yearlyDepartmentChartType = ref("count");
const contractTableType = ref("department");

// 图表实例
const weeklyChart = ref<HTMLElement>();
const departmentChart = ref<HTMLElement>();
const levelChart = ref<HTMLElement>();

// 新增：合同图表实例
const contractTimeChart = ref<HTMLElement>();
const contractDepartmentChart = ref<HTMLElement>();
const yearlyDepartmentChart = ref<HTMLElement>();

let weeklyChartInstance: echarts.ECharts;
let departmentChartInstance: echarts.ECharts;
let levelChartInstance: echarts.ECharts;

// 新增：合同图表实例
let contractTimeChartInstance: echarts.ECharts;
let contractDepartmentChartInstance: echarts.ECharts;
let yearlyDepartmentChartInstance: echarts.ECharts;

// 计算属性
const topDepartment = computed(() => {
  if (departmentStats.value.length === 0) return null;
  return departmentStats.value.reduce((prev, current) =>
    prev.count > current.count ? prev : current
  );
});

const topLevel = computed(() => {
  if (levelStats.value.length === 0) return null;
  return levelStats.value.reduce((prev, current) =>
    prev.count > current.count ? prev : current
  );
});

// 新增：合同相关计算属性
const topContractDepartment = computed(() => {
  if (contractDepartmentStats.value.length === 0) return null;
  return contractDepartmentStats.value.reduce((prev, current) =>
    prev.count > current.count ? prev : current
  );
});

// 方法
const formatAmount = (amount: number | null | undefined): string => {
  // 处理空值情况
  if (amount === null || amount === undefined || isNaN(amount)) {
    return "0.0";
  }

  if (amount >= 10000) {
    return (amount / 10000).toFixed(1) + "万";
  }
  return amount.toFixed(1);
};

const handleDateChange = () => {
  refreshData();
};

const refreshData = async () => {
  loading.value = true;
  try {
    if (activeTab.value === "opportunity") {
      // 加载商机数据
      await Promise.all([loadWeeklyStats(), loadComprehensiveStats()]);
    } else if (activeTab.value === "contract") {
      // 加载合同数据
      await Promise.all([
        loadContractTimeStats(),
        loadContractComprehensiveStats(),
        loadCurrentYearContractStats()
      ]);
    }

    // 更新图表
    await nextTick();
    updateCharts();
  } catch (error) {
    console.error("加载数据失败:", error);
    ElMessage.error("加载数据失败，请重试");
  } finally {
    loading.value = false;
  }
};

// 新增：加载合同移交时间维度统计数据
const loadContractTimeStats = async () => {
  const params: any = {};
  if (dateRange.value && dateRange.value.length === 2) {
    params.startDate = dateRange.value[0];
    params.endDate = dateRange.value[1];
  }

  try {
    const response = await getContractHandoverTimeStats(params);
    if (response.data) {
      // 根据当前选择的时间维度更新数据
      if (contractTimeType.value === "weekly") {
        contractTimeStats.value = response.data.weeklyStats;
      } else if (contractTimeType.value === "monthly") {
        contractTimeStats.value = response.data.monthlyStats;
      } else if (contractTimeType.value === "quarterly") {
        contractTimeStats.value = response.data.quarterlyStats;
      }

      // 更新时间维度概览数据
      Object.assign(contractTimeOverview, {
        avgMonthlyCount: response.data.totalStats.avgMonthlyCount,
        avgMonthlyAmount: response.data.totalStats.avgMonthlyAmount,
        totalMonths: response.data.totalStats.totalMonths
      });
    }
  } catch (error) {
    console.error("加载合同时间统计数据失败:", error);
    ElMessage.error("加载合同时间统计数据失败");
  }
};

// 新增：加载合同综合统计数据
const loadContractComprehensiveStats = async () => {
  const params: any = {};
  if (dateRange.value && dateRange.value.length === 2) {
    params.startDate = dateRange.value[0];
    params.endDate = dateRange.value[1];
  }

  try {
    const response = await getComprehensiveContractStats(params);
    if (response.data) {
      // 更新合同总体统计
      Object.assign(contractTotalStats, response.data.totalStats);

      // 处理部门统计数据，添加字典映射
      contractDepartmentStats.value = processDepartmentStats(
        response.data.departmentStats
      );
    }
  } catch (error) {
    console.error("加载合同综合统计数据失败:", error);
    ElMessage.error("加载合同综合统计数据失败");
  }
};

// 新增：加载今年实时签约数据
const loadCurrentYearContractStats = async () => {
  try {
    const response = await getCurrentYearContractStats();
    if (response.data) {
      // 更新今年总体统计
      Object.assign(currentYearStats.yearlyTotal, response.data.yearlyTotal);

      // 处理部门年度统计数据，添加字典映射
      currentYearStats.departmentYearlyStats =
        response.data.departmentYearlyStats.map(item => {
          const departmentName = getDepartmentLabel(item.departmentName);
          return {
            ...item,
            departmentName,
            originalDepartmentValue: item.departmentName,
            growthRate: item.growthRate || 0 // 添加默认值
          };
        });
    }
  } catch (error) {
    console.error("加载今年合同统计数据失败:", error);
    ElMessage.error("加载今年合同统计数据失败");
  }
};

const loadWeeklyStats = async () => {
  const params: any = {};
  if (dateRange.value && dateRange.value.length === 2) {
    params.startDate = dateRange.value[0];
    params.endDate = dateRange.value[1];
  }

  const response = await getWeeklyOpportunityStats(params);
  if (response.data) {
    weeklyStats.value = response.data.weeklyStats;
    Object.assign(weeklyOverview, {
      totalWeeks: response.data.totalWeeks,
      avgWeeklyCount: response.data.avgWeeklyCount,
      avgWeeklyAmount: response.data.avgWeeklyAmount
    });
  }
};

// 优化：部门字典映射函数
// 优化：部门映射函数（使用机构接口数据）
const getDepartmentLabel = (departmentValue: string): string => {
  if (!departmentValue) return "未知部门";

  // 从机构接口获取的部门数据中查找
  const deptItem = departmentDict.value.find(
    item => item.value === departmentValue || item.id === departmentValue
  );
  if (deptItem) {
    return deptItem.label;
  }

  // 如果没有找到，返回原始值
  return departmentValue;
};

// 优化：加载部门字典数据
// 优化：加载部门数据（从机构接口获取）
const loadDepartmentDict = async () => {
  try {
    // 使用机构接口获取type=4的部门数据
    const response = await getList({ type: 4 });
    if (response.code === 0 && response.data && Array.isArray(response.data)) {
      // 处理接口返回的数据格式
      departmentDict.value = response.data.map(item => ({
        value: item.id, // 使用id作为value
        label: item.name, // 使用name作为label
        code: item.code,
        sort: item.sort,
        id: item.id,
        type: item.type,
        parentId: item.parentId
      }));
      console.log("加载部门数据成功:", departmentDict.value);
    }
  } catch (error) {
    console.error("加载部门数据失败:", error);
    ElMessage.warning("部门数据加载失败，将显示原始值");
  }
};

// 优化：处理部门统计数据，添加字典映射
const processDepartmentStats = (rawDepartmentStats: any[]) => {
  return rawDepartmentStats.map(item => {
    const departmentValue = item.departmentName;
    const departmentName = getDepartmentLabel(departmentValue);

    return {
      ...item,
      departmentName,
      originalDepartmentValue: departmentValue,
      percentage: item.percentage || 0, // 添加默认值
      // 添加调试信息
      _debug: {
        originalValue: departmentValue,
        mappedName: departmentName,
        hasMapping: departmentName !== departmentValue
      }
    };
  });
};

// 新增：分级字典数据
// 新增：分级字典映射函数
const getLevelLabel = (levelValue: string): string => {
  if (!levelValue) return "未知分级";

  // 从本地字典数据中查找
  const dictItem = levelDict.value.find(item => item.value === levelValue);
  if (dictItem) {
    return dictItem.label;
  }

  // 如果本地字典没有找到，尝试使用工具函数
  const label = getDictLabel("opportunity_level", levelValue); // 请根据实际字典类型调整
  return label || levelValue;
};

// 新增：加载分级字典数据
const loadLevelDict = async () => {
  try {
    const response = await remote("opportunity_level"); // 请根据实际字典类型调整
    if (response.code === 0 && response.data && Array.isArray(response.data)) {
      levelDict.value = response.data.map(item => ({
        value: item.value,
        label: item.label,
        description: item.description,
        sort: item.sort,
        id: item.id,
        dictId: item.dictId,
        type: item.type
      }));

      console.log("分级字典加载成功:", levelDict.value);
    } else {
      console.warn("分级字典接口返回数据格式异常:", response);
      ElMessage.warning("分级字典数据格式异常");
    }
  } catch (error) {
    console.error("加载分级字典失败:", error);
    ElMessage.warning("分级字典加载失败，将显示原始值");
  }
};

// 新增：处理分级统计数据，添加字典映射
const processLevelStats = (rawLevelStats: any[]) => {
  return rawLevelStats.map(item => {
    const levelValue = item.levelName;
    const levelName = getLevelLabel(levelValue);

    return {
      ...item,
      levelName,
      originalLevelValue: levelValue,
      // 添加调试信息
      _debug: {
        originalValue: levelValue,
        mappedName: levelName,
        hasMapping: levelName !== levelValue
      }
    };
  });
};

// 修改：loadComprehensiveStats 函数
const loadComprehensiveStats = async () => {
  const params: any = {};
  if (dateRange.value && dateRange.value.length === 2) {
    params.startDate = dateRange.value[0];
    params.endDate = dateRange.value[1];
  }

  const response = await getComprehensiveOpportunityStats(params);
  if (response.data) {
    Object.assign(totalStats, response.data.totalStats);
    // 处理部门统计数据，添加字典映射
    departmentStats.value = processDepartmentStats(
      response.data.departmentStats
    );
    // 新增：处理分级统计数据，添加字典映射
    levelStats.value = processLevelStats(response.data.levelStats);
  }
};

const initCharts = () => {
  if (weeklyChart.value) {
    weeklyChartInstance = echarts.init(weeklyChart.value);
  }
  if (departmentChart.value) {
    departmentChartInstance = echarts.init(departmentChart.value);
  }
  if (levelChart.value) {
    levelChartInstance = echarts.init(levelChart.value);
  }
  if (contractTimeChart.value) {
    contractTimeChartInstance = echarts.init(contractTimeChart.value);
  }
  if (contractDepartmentChart.value) {
    contractDepartmentChartInstance = echarts.init(
      contractDepartmentChart.value
    );
  }
  if (yearlyDepartmentChart.value) {
    yearlyDepartmentChartInstance = echarts.init(yearlyDepartmentChart.value);
  }
};

const updateCharts = () => {
  if (activeTab.value === "opportunity") {
    // 先调整尺寸再更新数据
    weeklyChartInstance?.resize();
    departmentChartInstance?.resize();
    levelChartInstance?.resize();

    updateWeeklyChart();
    updateDepartmentChart();
    updateLevelChart();
  } else if (activeTab.value === "contract") {
    // 先调整尺寸再更新数据
    contractTimeChartInstance?.resize();
    contractDepartmentChartInstance?.resize();
    yearlyDepartmentChartInstance?.resize();

    updateContractTimeChart();
    updateContractDepartmentChart();
    updateYearlyDepartmentChart();
  }
};

const updateWeeklyChart = () => {
  if (!weeklyChartInstance || weeklyStats.value.length === 0) return;

  const option = {
    title: {
      text:
        weeklyChartType.value === "count"
          ? "每周商机数量趋势"
          : "每周商机金额趋势",
      left: "center",
      textStyle: { fontSize: 14 }
    },
    tooltip: {
      trigger: "axis",
      formatter: (params: any) => {
        const data = params[0];
        const value =
          weeklyChartType.value === "count"
            ? data.value + " 个"
            : formatAmount(data.value) + " 万元";
        return `${data.axisValue}<br/>${data.seriesName}: ${value}`;
      }
    },
    xAxis: {
      type: "category",
      data: weeklyStats.value.map(item => item.weekRange),
      axisLabel: {
        rotate: 45,
        fontSize: 10
      }
    },
    yAxis: {
      type: "value",
      name: weeklyChartType.value === "count" ? "数量" : "金额(万元)"
    },
    series: [
      {
        name: weeklyChartType.value === "count" ? "商机数量" : "商机金额",
        type: "line",
        data: weeklyStats.value.map(item =>
          weeklyChartType.value === "count" ? item.count : item.amount
        ),
        smooth: true,
        itemStyle: {
          color: "#409EFF"
        },
        areaStyle: {
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: "rgba(64, 158, 255, 0.3)" },
              { offset: 1, color: "rgba(64, 158, 255, 0.1)" }
            ]
          }
        }
      }
    ],
    grid: {
      left: "3%",
      right: "4%",
      bottom: "15%",
      containLabel: true
    }
  };

  weeklyChartInstance.setOption(option);
};

const updateDepartmentChart = () => {
  if (!departmentChartInstance || departmentStats.value.length === 0) return;

  // 定义绿色系颜色数组
  const greenColors = [
    "#67C23A", // 主绿色
    "#85CE61", // 浅绿色
    "#95D475", // 更浅绿色
    "#A4DA89", // 淡绿色
    "#B3E19D", // 很淡绿色
    "#C2E7B1" // 最淡绿色
  ];

  const option = {
    title: {
      text:
        departmentChartType.value === "count"
          ? "各部门商机数量"
          : "各部门商机金额",
      left: "center",
      textStyle: { fontSize: 14 }
    },
    tooltip: {
      trigger: "item",
      formatter: (params: any) => {
        const value =
          departmentChartType.value === "count"
            ? params.value + " 个"
            : formatAmount(params.value) + " 万元";
        return `${params.name}<br/>${value} (${params.percent}%)`;
      }
    },
    series: [
      {
        type: "pie",
        radius: ["40%", "70%"],
        data: departmentStats.value.map((item, index) => ({
          name: item.departmentName,
          value:
            departmentChartType.value === "count" ? item.count : item.amount,
          itemStyle: {
            color: greenColors[index % greenColors.length] // 使用绿色系颜色
          }
        })),
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: "rgba(0, 0, 0, 0.5)"
          }
        },
        label: {
          fontSize: 10
        }
      }
    ]
  };

  departmentChartInstance.setOption(option);
};

const updateLevelChart = () => {
  if (!levelChartInstance || levelStats.value.length === 0) return;

  const option = {
    title: {
      text:
        levelChartType.value === "count"
          ? "商机分级数量分布"
          : "商机分级金额分布",
      left: "center",
      textStyle: { fontSize: 14 }
    },
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow"
      },
      formatter: (params: any) => {
        const data = params[0];
        const value =
          levelChartType.value === "count"
            ? data.value + " 个"
            : formatAmount(data.value) + " 万元";
        return `${data.axisValue}<br/>${data.seriesName}: ${value}`;
      }
    },
    xAxis: {
      type: "category",
      data: levelStats.value.map(item => item.levelName),
      axisLabel: {
        fontSize: 10
      }
    },
    yAxis: {
      type: "value",
      name: levelChartType.value === "count" ? "数量" : "金额(万元)"
    },
    series: [
      {
        name: levelChartType.value === "count" ? "商机数量" : "商机金额",
        type: "bar",
        barWidth: "40%", // 设置柱子宽度为40%
        barMaxWidth: 60, // 设置柱子最大宽度为60px
        data: levelStats.value.map(item =>
          levelChartType.value === "count" ? item.count : item.amount
        ),
        itemStyle: {
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: "#67C23A" },
              { offset: 1, color: "#85CE61" }
            ]
          },
          borderRadius: [4, 4, 0, 0] // 添加圆角效果，让柱子更美观
        }
      }
    ],
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true
    }
  };

  levelChartInstance.setOption(option);
};

// 新增：合同图表更新函数
const updateContractTimeChart = () => {
  if (!contractTimeChartInstance || contractTimeStats.value.length === 0)
    return;

  // 根据时间维度获取正确的标签字段
  const getTimeLabel = (item: any) => {
    if (contractTimeType.value === "weekly") {
      return item.weekRange || item.week;
    } else if (contractTimeType.value === "monthly") {
      return item.monthRange || item.month;
    } else {
      return item.quarterRange || item.quarter;
    }
  };

  const option = {
    title: {
      text: `${contractTimeType.value === "weekly" ? "每周" : contractTimeType.value === "monthly" ? "每月" : "每季度"}合同移交${contractTimeChartType.value === "count" ? "数量" : "金额"}趋势`,
      left: "center",
      textStyle: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#303133"
      }
    },
    tooltip: {
      trigger: "axis",
      backgroundColor: "rgba(50, 50, 50, 0.9)",
      borderColor: "#67C23A",
      borderWidth: 1,
      textStyle: {
        color: "#fff"
      },
      formatter: (params: any) => {
        const data = params[0];
        const value =
          contractTimeChartType.value === "count"
            ? data.value + " 个"
            : formatAmount(data.value) + " 万元";
        return `${data.axisValue}<br/><span style="color: #67C23A;">●</span> ${data.seriesName}: ${value}`;
      }
    },
    xAxis: {
      type: "category",
      data: contractTimeStats.value.map(item => getTimeLabel(item)),
      axisLabel: {
        rotate: 45,
        fontSize: 12,
        color: "#606266"
      },
      axisLine: {
        lineStyle: {
          color: "#DCDFE6"
        }
      }
    },
    yAxis: {
      type: "value",
      name: contractTimeChartType.value === "count" ? "数量" : "金额(万元)",
      nameTextStyle: {
        color: "#606266",
        fontSize: 12
      },
      axisLabel: {
        color: "#606266",
        fontSize: 11
      },
      splitLine: {
        lineStyle: {
          color: "#F2F6FC",
          type: "dashed"
        }
      }
    },
    series: [
      {
        name: contractTimeChartType.value === "count" ? "合同数量" : "合同金额",
        type: "line",
        data: contractTimeStats.value.map(item =>
          contractTimeChartType.value === "count" ? item.count : item.amount
        ),
        smooth: true,
        symbol: "circle",
        symbolSize: 6,
        itemStyle: {
          color: "#67C23A",
          borderWidth: 2,
          borderColor: "#fff"
        },
        lineStyle: {
          width: 3,
          shadowColor: "rgba(103, 194, 58, 0.3)",
          shadowBlur: 10,
          shadowOffsetY: 5
        },
        areaStyle: {
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: "rgba(103, 194, 58, 0.4)" },
              { offset: 0.5, color: "rgba(103, 194, 58, 0.2)" },
              { offset: 1, color: "rgba(103, 194, 58, 0.05)" }
            ]
          }
        }
      }
    ],
    grid: {
      left: "3%",
      right: "4%",
      bottom: "15%",
      top: "15%",
      containLabel: true
    },
    animation: true,
    animationDuration: 1000,
    animationEasing: "cubicOut"
  };

  contractTimeChartInstance.setOption(option, true);
};

const updateContractDepartmentChart = () => {
  if (
    !contractDepartmentChartInstance ||
    contractDepartmentStats.value.length === 0
  )
    return;

  const option = {
    title: {
      text:
        contractDepartmentChartType.value === "count"
          ? "各部门合同数量"
          : "各部门合同金额",
      left: "center",
      textStyle: { fontSize: 14 }
    },
    tooltip: {
      trigger: "item",
      formatter: (params: any) => {
        const value =
          contractDepartmentChartType.value === "count"
            ? params.value + " 个"
            : formatAmount(params.value) + " 万元";
        return `${params.name}<br/>${value} (${params.percent}%)`;
      }
    },
    series: [
      {
        type: "pie",
        radius: ["40%", "70%"],
        data: contractDepartmentStats.value.map(item => ({
          name: item.departmentName,
          value:
            contractDepartmentChartType.value === "count"
              ? item.count
              : item.amount
        })),
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: "rgba(0, 0, 0, 0.5)"
          }
        },
        label: {
          fontSize: 10
        }
      }
    ]
  };

  contractDepartmentChartInstance.setOption(option);
};

const updateYearlyDepartmentChart = () => {
  if (
    !yearlyDepartmentChartInstance ||
    currentYearStats.departmentYearlyStats.length === 0
  )
    return;

  const option = {
    title: {
      text:
        yearlyDepartmentChartType.value === "count"
          ? "今年各部门签约数量统计"
          : "今年各部门签约金额统计",
      left: "center",
      textStyle: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#303133"
      }
    },
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
        shadowStyle: {
          color: "rgba(230, 162, 60, 0.1)"
        }
      },
      backgroundColor: "rgba(50, 50, 50, 0.9)",
      borderColor: "#E6A23C",
      borderWidth: 1,
      textStyle: {
        color: "#fff"
      },
      formatter: (params: any) => {
        const data = params[0];
        const value =
          yearlyDepartmentChartType.value === "count"
            ? data.value + " 个"
            : formatAmount(data.value) + " 万元";
        return `${data.axisValue}<br/><span style="color: #E6A23C;">●</span> ${data.seriesName}: ${value}`;
      }
    },
    xAxis: {
      type: "category",
      data: currentYearStats.departmentYearlyStats.map(
        item => item.departmentName
      ),
      axisLabel: {
        fontSize: 12,
        rotate: 45,
        color: "#606266"
      },
      axisLine: {
        lineStyle: {
          color: "#DCDFE6"
        }
      }
    },
    yAxis: {
      type: "value",
      name: yearlyDepartmentChartType.value === "count" ? "数量" : "金额(万元)",
      nameTextStyle: {
        color: "#606266",
        fontSize: 12
      },
      axisLabel: {
        color: "#606266",
        fontSize: 11
      },
      splitLine: {
        lineStyle: {
          color: "#F2F6FC",
          type: "dashed"
        }
      }
    },
    series: [
      {
        name:
          yearlyDepartmentChartType.value === "count" ? "签约数量" : "签约金额",
        type: "bar",
        barWidth: "40%",
        barMaxWidth: 60,
        data: currentYearStats.departmentYearlyStats.map(item => {
          const value =
            yearlyDepartmentChartType.value === "count"
              ? item.yearlyCount || 0
              : item.yearlyAmount || 0;
          return value;
        }),
        itemStyle: {
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: "#E6A23C" },
              { offset: 0.5, color: "#F7BA2A" },
              { offset: 1, color: "#EEBE77" }
            ]
          },
          borderRadius: [6, 6, 0, 0],
          shadowColor: "rgba(230, 162, 60, 0.3)",
          shadowBlur: 10,
          shadowOffsetY: 5
        },
        emphasis: {
          itemStyle: {
            shadowBlur: 15,
            shadowColor: "rgba(230, 162, 60, 0.5)"
          }
        }
      }
    ],
    grid: {
      left: "3%",
      right: "4%",
      bottom: "20%",
      top: "15%",
      containLabel: true
    },
    animation: true,
    animationDuration: 1200,
    animationEasing: "bounceOut",
    animationDelay: (idx: number) => idx * 100
  };

  yearlyDepartmentChartInstance.setOption(option, true);
};

// 监听图表类型变化
watch(weeklyChartType, updateWeeklyChart);
watch(departmentChartType, updateDepartmentChart);
watch(levelChartType, updateLevelChart);

// 新增：监听合同图表类型变化
watch(contractTimeChartType, updateContractTimeChart);
watch(contractDepartmentChartType, updateContractDepartmentChart);
watch(yearlyDepartmentChartType, updateYearlyDepartmentChart);

// 修改：监听标签页切换
watch(activeTab, async newTab => {
  await refreshData();

  // 等待DOM更新后重新调整图表尺寸
  await nextTick();

  // 根据当前标签页调整对应图表尺寸
  if (newTab === "opportunity") {
    weeklyChartInstance?.resize();
    departmentChartInstance?.resize();
    levelChartInstance?.resize();
  } else if (newTab === "contract") {
    contractTimeChartInstance?.resize();
    contractDepartmentChartInstance?.resize();
    yearlyDepartmentChartInstance?.resize();
  }

  // 更新图表数据
  updateCharts();
});

// 新增：监听合同时间维度切换
watch(contractTimeType, async () => {
  if (activeTab.value === "contract") {
    await loadContractTimeStats();
    // 等待数据加载完成后更新图表
    await nextTick();
    updateContractTimeChart();
  }
});

// 新增：初始化合同图表
const initContractCharts = () => {
  if (contractTimeChart.value) {
    contractTimeChartInstance = echarts.init(contractTimeChart.value);
  }
  if (contractDepartmentChart.value) {
    contractDepartmentChartInstance = echarts.init(
      contractDepartmentChart.value
    );
  }
  if (yearlyDepartmentChart.value) {
    yearlyDepartmentChartInstance = echarts.init(yearlyDepartmentChart.value);
  }
};

// 新增：延迟初始化合同图表
const initContractChartsDelayed = async () => {
  // 等待DOM完全渲染
  await nextTick();

  // 延迟一小段时间确保容器尺寸稳定
  setTimeout(() => {
    if (contractTimeChart.value && !contractTimeChartInstance) {
      contractTimeChartInstance = echarts.init(contractTimeChart.value);
    }
    if (contractDepartmentChart.value && !contractDepartmentChartInstance) {
      contractDepartmentChartInstance = echarts.init(
        contractDepartmentChart.value
      );
    }
    if (yearlyDepartmentChart.value && !yearlyDepartmentChartInstance) {
      yearlyDepartmentChartInstance = echarts.init(yearlyDepartmentChart.value);
    }

    // 初始化后立即调整尺寸
    contractTimeChartInstance?.resize();
    contractDepartmentChartInstance?.resize();
    yearlyDepartmentChartInstance?.resize();
  }, 100);
};
const openCustomer = ref(false);
const customerCard = ref([
  {
    value: 0,
    label: "一周内未拜访客户数量",
    key: "oneWeekUnvisited",
    color: "#67C23A" // 绿色
  },
  {
    value: 0,
    label: "一周以上未拜访客户数量",
    key: "oneWeekToOneMonthUnvisited",
    color: "#E6A23C" // 黄色
  },
  {
    value: 0,
    label: "一月以上未拜访客户数量",
    key: "oneMonthAboveUnvisited",
    color: "#F56C6C" // 红色
  }
]);
async function initCustomer() {
  try {
    const { data } = await getCustomerVisitStatistics();
    if (data) {
      customerCard.value.forEach(item => {
        const value = data[item.key];
        if (!!value) {
          openCustomer.value = true;
          item.value = value;
        }
      });
    }
  } catch (error) {
    console.error("获取未拜访客户信息失败", error);
  }
}
const router = useRouter();
function toCustomer(visitTimeFilter: string) {
  router.push({
    path: "/crm/customermanager/customerinfo",
    query: { visitTimeFilter }
  });
}
// 修改：onMounted 生命周期
// 确保在组件挂载时调用加载函数
onMounted(async () => {
  initCustomer();
  // 加载部门数据（从机构接口）
  await loadDepartmentDict();
  // 加载分级字典数据（继续使用字典）
  await loadLevelDict();
  // 初始化图表
  await nextTick();
  initCharts();

  // 初始化合同图表实例
  initContractCharts();

  // 加载数据
  await refreshData();

  // 监听窗口大小变化
  window.addEventListener("resize", () => {
    // 添加防抖处理
    clearTimeout(window.resizeTimer);
    window.resizeTimer = setTimeout(() => {
      weeklyChartInstance?.resize();
      departmentChartInstance?.resize();
      levelChartInstance?.resize();
      contractTimeChartInstance?.resize();
      contractDepartmentChartInstance?.resize();
      yearlyDepartmentChartInstance?.resize();
    }, 100);
  });
});
</script>

<style lang="scss" scoped>
.opportunity-dashboard {
  padding: 20px;
  background-color: #f5f7fa;
  min-height: 100vh;

  .dashboard-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
    padding: 20px 0;
    border-bottom: 2px solid #f0f2f5;

    h2 {
      margin: 0;
      font-size: 24px;
      font-weight: 700;
      color: #1f2937;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .time-filter {
      display: flex;
      align-items: center;
      gap: 12px;

      .el-date-editor {
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        border-radius: 8px;
      }
    }
  }

  .stats-cards {
    margin-bottom: 20px;

    .stats-card {
      height: 180px; // 从140px增加到180px
      transition: all 0.3s ease;
      cursor: pointer;
      position: relative;
      overflow: hidden;

      &::before {
        content: "";
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 2px;
        background: linear-gradient(
          90deg,
          transparent,
          rgba(255, 255, 255, 0.8),
          transparent
        );
        transition: left 0.5s;
      }

      &:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);

        &::before {
          left: 100%;
        }
      }

      .card-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 15px;

        .card-title {
          font-size: 14px;
          font-weight: 600;
          color: #606266;
        }

        .card-icon {
          font-size: 20px;
          color: #909399;
        }
      }

      .stats-content {
        .main-stat {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-bottom: 15px;

          .stat-number {
            font-size: 32px;
            font-weight: bold;
            color: #409eff;
            line-height: 1;

            position: relative;

            &::after {
              content: "";
              position: absolute;
              bottom: -4px;
              left: 50%;
              transform: translateX(-50%);
              width: 0;
              height: 2px;
              background: currentColor;
              transition: width 0.3s ease;
            }
          }

          .stat-label {
            font-size: 13px;
            color: #606266; // 从 #909399 改为更深的颜色
            margin-top: 6px;
            font-weight: 500; // 增加字重
          }
        }

        .sub-stats {
          display: flex;
          justify-content: space-around;
          gap: 8px;

          .sub-stat {
            display: flex;
            flex-direction: column;
            align-items: center;
            flex: 1;

            .sub-number {
              font-size: 18px;
              font-weight: 600;
              color: #303133; // 从 #606266 改为更深的颜色
              line-height: 1.2;
            }

            .sub-label {
              font-size: 11px;
              color: #606266; // 从 #C0C4CC 改为更深的颜色
              margin-top: 4px;
              text-align: center;
              word-break: break-all;
              font-weight: 500; // 增加字重
            }
          }
        }
      }
    }

    // 针对全量商机统计的特殊样式
    .total-stats {
      .sub-stats {
        display: grid;
        grid-template-columns: repeat(3, 1fr); // 三列布局
        gap: 8px;

        .sub-stat {
          .sub-label {
            font-size: 10px; // 稍微小一点以适应三列布局
          }
        }
      }
    }
  }

  .charts-section {
    margin-bottom: 20px;

    .chart-card {
      .chart-header {
        display: flex;
        justify-content: space-between;
        align-items: center;

        span {
          font-weight: 600;
          color: #303133;
        }
      }

      .chart-container {
        height: 300px;
        width: 100%;
        min-height: 300px; // 确保最小高度
        position: relative; // 添加定位
      }

      .table-container {
        height: 300px;
      }
    }
  }
}

:deep(.el-card__header) {
  padding: 15px 20px;
  border-bottom: 1px solid #ebeef5;
}

:deep(.el-card__body) {
  padding: 20px;
}

:deep(.el-table) {
  .el-table__header {
    th {
      background-color: #f5f7fa;
      color: #606266;
      font-weight: 600;
    }
  }
}

.dashboard-header {
  .header-controls {
    display: flex;
    align-items: center;
    gap: 20px;
  }
}

.contract-stats {
  &.total-stats {
    .card-icon {
      color: #67c23a;
    }

    .stat-number {
      color: #67c23a;
    }
  }

  &.time-stats {
    .card-icon {
      color: #e6a23c;
    }

    .stat-number {
      color: #e6a23c;
    }
  }

  &.department-stats {
    .card-icon {
      color: #409eff;
    }

    .stat-number {
      color: #409eff;
    }
  }

  &.realtime-stats {
    .card-icon {
      color: #f56c6c;
    }

    .stat-number {
      color: #f56c6c;
    }
  }
}

.chart-controls {
  display: flex;
  gap: 8px;
}

.growth-positive {
  color: #67c23a;
  font-weight: 600;
}

.growth-negative {
  color: #f56c6c;
  font-weight: 600;
}

:deep(.el-segmented) {
  .el-segmented__item {
    padding: 8px 16px;
    font-weight: 500;
  }
}
</style>
