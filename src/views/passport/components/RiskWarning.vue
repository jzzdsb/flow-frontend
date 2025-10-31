<template>
  <div class="risk-warning-container">
    <el-card class="warning-card" :style="getWarnCardStyle">
      <!-- 头部标题区域 -->
      <div class="card-header">
        <div class="title-wrapper">
          <i class="fa fa-exclamation-triangle mr-2 text-warning" />
          <span class="title">风险预警</span>
        </div>
        <el-button
          type="text"
          size="small"
          class="more-btn"
          @click="handleViewMore"
        >
          更多 <i class="fa fa-angle-right ml-1" />
        </el-button>
      </div>
      <el-row v-if="currentSysType == '1'" :gutter="12" style="width: 100%">
        <!-- <el-col :span="8">
          <div class="risk-warning-pie-item" style="flex-shrink: 0">
            <div
              ref="warnEcharts"
              style="width: 100%; height: 100%; cursor: pointer"
            />
          </div>

          <div v-if="currentSysType == '1'" class="risk-warning-bottom">
            <div class="risk-warning-bottom-item">
              <div style="height: 12px; width: 12px; background: #ed2e2c" />
              <span class="ml-[8px]">红色</span>
            </div>
            <div class="risk-warning-bottom-item">
              <div style="height: 12px; width: 12px; background: #ffd168" />
              <span class="ml-[8px]">黄色</span>
            </div>
            <div class="risk-warning-bottom-item">
              <div style="height: 12px; width: 12px; background: #ff8e52" />
              <span class="ml-[8px]">橙色</span>
            </div>
          </div>
        </el-col> -->
        <el-col :span="24">
          <div class="flex" style="margin-bottom: 10px; margin-top: 5px">
            <div
              v-show="showLeftArrow"
              class="arrow-button"
              role="button"
              tabindex="0"
              aria-label="向左滚动"
              @click="left"
              @keydown.enter="left"
              @keydown.space="left"
            >
              <el-icon><ArrowLeft /></el-icon>
            </div>
            <div ref="warnTypeContainer" class="flex warnType">
              <div
                v-for="item in warnType"
                :key="item.value"
                class="warnType_Item"
                :class="{ active: item.value === currentWarnType }"
                @click="handleWarnTypeClick(item)"
              >
                {{ item.label }}
              </div>
            </div>
            <div
              v-show="showRightArrow"
              class="arrow-button"
              role="button"
              tabindex="0"
              aria-label="向右滚动"
              @click="right"
              @keydown.enter="right"
              @keydown.space="right"
            >
              <el-icon><ArrowRight /></el-icon>
            </div>
          </div>
          <el-row style="justify-content: space-between">
            <el-col :span="8">
              <div class="risk-warning-pie-item" style="flex-shrink: 0">
                <div
                  ref="warnEcharts"
                  style="width: 100%; height: 100%; cursor: pointer"
                />
              </div>

              <div v-if="currentSysType == '1'" class="risk-warning-bottom">
                <div class="risk-warning-bottom-item">
                  <div style="height: 12px; width: 12px; background: #ed2e2c" />
                  <span class="ml-[8px]">红色</span>
                </div>
                <div class="risk-warning-bottom-item">
                  <div style="height: 12px; width: 12px; background: #ffd168" />
                  <span class="ml-[8px]">黄色</span>
                </div>
                <div class="risk-warning-bottom-item">
                  <div style="height: 12px; width: 12px; background: #ff8e52" />
                  <span class="ml-[8px]">橙色</span>
                </div>
              </div>
            </el-col>
            <el-col :span="16">
              <el-scrollbar height="220px">
                <div
                  v-if="warnList.length > 0"
                  style="
                    overflow-y: auto;
                    width: 100%;
                    white-space: normal;
                    word-wrap: break-word;
                  "
                >
                  <div class="warn-items-container">
                    <el-row
                      v-for="(pair, index) in groupedWarnList"
                      :key="index"
                      class="warn-item-row"
                    >
                      <div class="warn-item-wrapper">
                        <div
                          class="warn-item-content"
                          @click="pairClick(pair[0])"
                        >
                          <div class="warn-item-icon" />
                          <span class="warn-item-label">
                            {{ pair[0].label }}
                          </span>
                          <span class="warn-item-value">
                            {{ pair[0].value }}
                          </span>
                        </div>
                      </div>

                      <div
                        :class="
                          pair[1]
                            ? 'warn-item-wrapper'
                            : 'warn-item-placeholder'
                        "
                      >
                        <div
                          v-if="pair[1]"
                          class="warn-item-content"
                          @click="pairClick(pair[1])"
                        >
                          <div class="warn-item-icon" />
                          <span class="warn-item-label">
                            {{ pair[1].label }}
                          </span>
                          <span class="warn-item-value">
                            {{ pair[1].value }}
                          </span>
                        </div>
                      </div>
                    </el-row>
                  </div>
                </div>
                <div v-else style="text-align: center">
                  <el-image
                    style="width: 150px; height: 150px"
                    :src="Empty"
                    fit="cover"
                  />
                </div>
              </el-scrollbar>
            </el-col>
          </el-row>
        </el-col>
      </el-row>

      <div v-if="currentSysType == '2'" class="warning-list">
        <el-empty v-if="messageList.length === 0" description="暂无预警信息" />

        <el-scrollbar v-else class="scroll-container">
          <div class="warning-items">
            <el-row
              v-for="(warning, index) in messageList"
              :key="warning.id"
              class="warning-item"
              :class="`level-${warning.level}`"
              @click="handleWarningClick(warning)"
            >
              <el-col :span="3" class="warning-index">
                {{ index + 1 }}
              </el-col>

              <el-col :span="13" class="warning-company">
                {{ warning.messageContent }}
              </el-col>

              <el-col :span="8" class="warning-status">
                <el-tag
                  :type="
                    warning.level === 'high'
                      ? 'danger'
                      : warning.level === 'medium'
                        ? 'warning'
                        : 'info'
                  "
                  :effect="'light'"
                  class="status-tag"
                >
                  {{ warning.messageTitle }}
                </el-tag>
              </el-col>
            </el-row>
          </div>
        </el-scrollbar>
      </div>
    </el-card>
    <el-dialog
      v-model="visible"
      style="border-radius: 10px"
      width="60%"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      class="notice-detail-dialog"
      @close="() => (messageTitle = '')"
    >
      <template #header>
        <h2>{{ earlyTitle }}</h2>
      </template>
      <div class="early-main">
        <Sysmessage
          v-if="messageTitle"
          :isRouter="false"
          :messageTitle="messageTitle"
          class="hide-table-header"
        />
      </div>
    </el-dialog>
    <el-dialog
      v-model="dialogVisible"
      :destroy-on-close="true"
      :close-on-click-modal="false"
      :title="riskMatterTitle"
      width="80%"
    >
      <Alertmessage :riskMatter="riskMatter" />
    </el-dialog>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, onUnmounted, nextTick } from "vue";
import {
  getPage,
  category,
  matterCount,
  matter
} from "@/api/passport/alertmessage";
import { useRouter } from "vue-router";
import Sysmessage from "../sysmessage/index.vue";
import groupImg from "@/assets/appcenter/group.png";
import * as echarts from "echarts";
import Empty from "@/assets/appcenter/empty.png";
import Alertmessage from "./alertmessage.vue";
const router = useRouter();
const currentSysType = ref(import.meta.env.VITE_GZ_LOGIN);
const messageList = ref([]);

const leftList = ref([]);
const middleList = ref([]);
const rightList = ref([]);

const visible = ref(false);
const earlyTitle = ref("");
const messageTitle = ref("");
const getWarnCardStyle = computed(() => {
  let styleObj = {};
  // 国资
  if (currentSysType.value == "1") {
    styleObj.height = "330px";
  }
  // 企业
  if (currentSysType.value == "2") {
    styleObj.height = "450px";
  }
  return styleObj;
});
const warnType = ref();
const warnEcharts = ref(null);
const warnList = ref([]);
const myChart = ref(null);

const warnTypeContainer = ref(null);

const showLeftArrow = ref(false);
const showRightArrow = ref(false);
const warningMatter = ref([]);

const groupedWarnList = computed(() => {
  const result = [];
  for (let i = 0; i < warnList.value.length; i += 2) {
    result.push(warnList.value.slice(i, i + 2));
  }
  return result;
});
// 检查箭头显示状态
const checkArrowsVisibility = () => {
  const container = warnTypeContainer.value;
  if (!container) return;

  const { scrollWidth, clientWidth, scrollLeft } = container;
  const isOverflowing = scrollWidth > clientWidth;
  const threshold = 2; // 阈值

  if (!isOverflowing) {
    showLeftArrow.value = false;
    showRightArrow.value = false;
  } else {
    showLeftArrow.value = scrollLeft > threshold;
    showRightArrow.value = scrollLeft + clientWidth + threshold < scrollWidth;
  }
};
const left = () => {
  const container = warnTypeContainer.value;
  if (container.scrollLeft > 0) {
    container.scrollLeft -= 180;
    setTimeout(checkArrowsVisibility, 100);
  }
};

const right = () => {
  const container = warnTypeContainer.value;
  if (container.scrollLeft < container.scrollWidth - container.clientWidth) {
    container.scrollLeft += 180;
    setTimeout(checkArrowsVisibility, 100);
  }
};

// 监听滚动事件
const handleScroll = () => {
  checkArrowsVisibility();
};

onMounted(() => {
  initializeChart();
  loadData();
});

function initializeChart() {
  if (!myChart.value && warnEcharts.value) {
    myChart.value = echarts.init(warnEcharts.value);
  }
}

async function loadData() {
  try {
    const categoryRes = await category();
    warnType.value = categoryRes.data || [];
    warnType.value.unshift({ label: "全部", value: "0" });

    // 等待matter数据加载完成
    const matterRes = await matter();
    warningMatter.value = matterRes.data || [];

    // 初始化箭头显示状态
    nextTick(() => {
      checkArrowsVisibility();
    });
  } catch (error) {
    console.error("数据加载失败:", error);
  }
}
const currentWarnType = ref("0");

function processWarningData(data) {
  if (!Array.isArray(data)) return [];

  return data.map(item => {
    return {
      ...item,
      warningList: item.warningDetail ? item.warningDetail.split("\n") : []
    };
  });
}

// 在组件销毁前移除事件监听
onUnmounted(() => {
  if (warnTypeContainer.value) {
    warnTypeContainer.value.removeEventListener("scroll", handleScroll);
  }
  if (myChart.value) {
    myChart.value.dispose();
    myChart.value = null;
  }
});
const dialogVisible = ref(false);
const riskMatter = ref("");
const riskMatterTitle = ref("");
const pairClick = row => {
  riskMatterTitle.value = row.label;
  riskMatter.value = row.key;
  dialogVisible.value = true;
};

const cEcharts = data => {
  // 确保data存在且为数组
  const validData = Array.isArray(data) ? data : [];
  let text = validData.length;
  let query = {
    red: 0,
    yellow: 0,
    orange: 0
  };

  // 清空之前的数据避免重复累积
  leftList.value = [];
  middleList.value = [];
  rightList.value = [];
  messageList.value = [];

  validData.forEach(item => {
    const newItem = { ...item };

    // 使用严格相等比较，避免类型转换问题
    if (item.warningLevel === "3") {
      newItem.level = "high";
      leftList.value.push(newItem);
      query.red++;
    } else if (item.warningLevel === "2") {
      newItem.level = "medium";
      middleList.value.push(newItem);
      query.yellow++;
    } else {
      newItem.level = "low";
      rightList.value.push(newItem);
      query.orange++;
    }
    messageList.value.push(newItem);
  });

  initEcharts(text, query);
};

const initEcharts = (text, query) => {
  // 校验 myChart 是否已初始化
  if (!myChart.value) {
    console.warn("myChart is not initialized.");
    return;
  }

  // 校验 query 参数是否完整且为数字
  const redValue = Number(query.red) || 0;
  const yellowValue = Number(query.yellow) || 0;
  const orangeValue = Number(query.orange) || 0;

  // 提取颜色配置函数
  const createRadialColor = (colorStops, x = 0, y = 0, r = 1.5) => ({
    type: "radial",
    x,
    y,
    r,
    colorStops
  });

  const option = {
    title: {
      text: text,
      subtext: "预警数量",
      left: "center",
      top: "35%",
      textStyle: {
        fontSize: 30,
        fontWeight: 600,
        color: "#ED2F2D"
      },
      subtextStyle: {
        fontSize: 12,
        color: "#606266"
      }
    },
    tooltip: {
      trigger: "item",
      position: "top"
    },
    series: [
      {
        type: "pie",
        radius: ["50%", "80%"],
        avoidLabelOverlap: false,
        label: {
          show: false,
          position: "center"
        },
        labelLine: {
          show: false
        },
        emphasis: {
          disabled: true
        },
        data: [
          {
            value: redValue,
            name: "红色预警",
            itemStyle: {
              color: createRadialColor([
                { offset: 0, color: "#ED2E2C" },
                { offset: 1, color: "#FF9594" }
              ])
            }
          },
          {
            value: yellowValue,
            name: "黄色预警",
            itemStyle: {
              color: createRadialColor(
                [
                  { offset: 0, color: "#FFE5A9" }, // 已修复多余空格
                  { offset: 1, color: "#FFBC24" } // 已修复多余空格
                ],
                0,
                0,
                2.5
              )
            }
          },
          {
            value: orangeValue,
            name: "橙色预警",
            itemStyle: {
              color: createRadialColor(
                [
                  { offset: 1, color: "#FFBA95" },
                  { offset: 0, color: "#FF8E52" }
                ],
                0,
                1,
                1.5
              )
            }
          }
        ]
      }
    ]
  };

  myChart.value.setOption(option);
};
// 处理预警项点击
const handleWarningClick = warning => {
  router.push({
    path: "/backendmanage/messagecenter/sysmessage",
    query: { id: warning.id }
  });
};

// 处理查看更多
const handleViewMore = () => {
  router.push("/backendmanage/messagecenter/alertmessage");
};

const handleWarnTypeClick = item => {
  currentWarnType.value = item.value;
  // 更新箭头显示状态
  nextTick(() => {
    checkArrowsVisibility();
  });
};
</script>

<style scoped>
.arrow-button {
  line-height: 24px;
  cursor: pointer;
  align-items: center;
  display: flex;
}
.risk-warning-container {
  width: 100%;
}

.risk-warning-pie-item {
  width: 85%;
  height: calc(230px - 30px);
}

.risk-warning-bottom {
  display: flex;
  justify-content: space-around;
  align-items: center;
}

.risk-warning-bottom-item {
  display: flex;
  align-items: center;
  font-weight: 500;
  font-family: Microsoft YaHei;
}

.warning-card {
  height: 330px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;

  /*&:hover {*/
  /*  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.12);*/
  /*}*/
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.title-wrapper {
  display: flex;
  align-items: center;
}

.title {
  font-size: 20px;
  font-weight: bold;
  color: #303133;
}

.more-btn {
  color: rgb(83, 109, 254);
  transition: all 0.2s;
  font-size: 16px;

  &:hover {
    /* color: #66b1ff; */
    transform: translateX(2px);
  }
}

.warning-list {
  padding: 0;
}

.scroll-container {
  height: 320px;
}

.warning-items {
  padding: 10px 0;
}

.warning-item {
  padding: 7px 9px;
  margin-bottom: 10px;
  border-radius: 10px;
  transition: all 0.2s;
  cursor: pointer;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
  }

  &.level-high {
    background-color: rgba(255, 73, 73, 0.05);
  }

  &.level-medium {
    background-color: rgba(255, 184, 72, 0.05);
  }

  &.level-low {
    background-color: rgba(64, 158, 255, 0.05);
  }
}

.warning-index {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 500;
  color: #909399;
}

.warning-company {
  display: flex;
  align-items: center;
  font-size: 15px;
  color: #303133;
  font-weight: 400;
}

.warning-status {
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.status-tag {
  padding: 4px 10px;
  font-size: 13px;
  font-weight: 500;
  border-radius: 6px;
}

.early-main {
  border-top: 1px solid rgba(0, 0, 0, 0.2);
}

.warnType {
  overflow-x: scroll;
  justify-content: space-between;
  width: 100%;
}
.warnType_Item {
  flex-shrink: 0;
  color: #303133;
  font-family: Source Han Sans;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  margin-right: 10px;
  cursor: pointer;
  user-select: none;
}
.warnType_Item:last-child {
  margin-right: 0;
}
.active {
  color: #536dfe !important;
  border-bottom: 2px solid #536dfe !important;
}

.warnType-high {
  color: #ed2e2c;
}
.warnType-medium {
  color: #ffd168;
}
.warnType-low {
  color: #ff8e52;
}
.warn-items-container {
  width: 100%;
}

.warn-item-row {
  display: flex;
  width: 100%;
  margin-bottom: 10px;
}

.warn-item-wrapper {
  flex: 1;
  min-width: 0;
  display: flex;
}

.warn-item-wrapper:last-child {
  margin-right: 0;
}

.warn-item-placeholder {
  flex: 1;
  min-width: 0;
  display: flex;
}

.warn-item-content {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  font-size: 16px;
  padding: 8px 12px;
  cursor: pointer;
}
.warn-item-content:hover {
  border-radius: 10px;
  background-color: #f5f7fa;
}

.warn-item-icon {
  width: 6px;
  height: 6px;
  background: #f7b618;
  border-radius: 50%;
  margin-right: 5px;
  flex-shrink: 0;
}

.warn-item-label {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.warn-item-value {
  font-size: 14px;
  margin-left: 5px;
  flex-shrink: 0;
  font-weight: 500;
  color: #536dfe;
  width: 39px;
  border-radius: 100px;
  background: #f1f4ff;
  text-align: center;
}
::v-deep(.el-dialog__header) {
  padding: 16px 32px 16px 16px !important;
  border-bottom: 1px solid #f0f0f0;
  .el-dialog__title {
    color: rgba(0, 0, 0, 0.85) !important;
    font-weight: 500 !important;
    word-wrap: break-word !important;
  }
}
::v-deep(.avue-crud__header) {
  display: none;
}
::v-deep(.basic-container) {
  padding-top: 20px;
}
</style>
