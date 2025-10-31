<template>
  <div>
    <basic-container>
      <el-row :gutter="20">
        <el-col :span="2">
          <el-segmented
            v-model="currentTab"
            :options="projectTabs"
            direction="vertical"
            size="large"
            block
            @change="handleProjectTabClick"
          />
        </el-col>
        <el-col :span="22">
          <avue-crud :data="tableData" :option="projectOption">
            <template #header="{}">
              <div class="px-1 my-2">
                <el-row :gutter="10">
                  <el-col
                    v-for="(item, index) in cardConfig"
                    :key="index"
                    :span="3"
                    :xl="3"
                    :lg="4"
                    :md="6"
                    :sm="12"
                    :xs="24"
                  >
                    <el-card shadow="never">
                      <div
                        class="flex flex-row items-center gap-2 p-4 h-20 bg-gradient-to-r from-blue-50 to-fuchsia-50"
                      >
                        <div class="flex flex-col items-start">
                          <span>{{ item.label }}</span>
                          <span class="text-xl font-bold">
                            {{ item.value }}
                          </span>
                        </div>
                        <el-image
                          v-if="item.icon"
                          :src="item.icon"
                          class="w-14 h-14"
                        />
                      </div>
                    </el-card>
                  </el-col>
                </el-row>
              </div>
            </template>
          </avue-crud>
        </el-col>
      </el-row>
    </basic-container>
  </div>
</template>
<script lang="ts" setup>
import { ref } from "vue";
import { tableColumns, tableData } from "./data";
import riskWarning from "@/assets/pms/icon//risk-warning.png";
const currentTab = ref("all");
const projectTabs = ref([
  {
    label: "全部项目",
    value: "all"
  },
  {
    label: "我负责的",
    value: "my"
  },
  {
    label: "我参与的",
    value: "join"
  },
  {
    label: "我关注的",
    value: "focus"
  }
]);
// 统计卡片配置
const cardConfig = ref([
  {
    label: "项目总数",
    value: 0,
    key: "projectTotal"
  },
  {
    label: "未启动",
    value: 0,
    key: "notStart"
  },
  {
    label: "实施中",
    value: 0,
    key: "inProgress"
  },
  {
    label: "完成上线",
    value: 0,
    key: "online"
  },
  {
    label: "完成初验",
    value: 0,
    key: "initialAcceptance"
  },
  {
    label: "完成终验",
    value: 0,
    key: "finalAcceptance"
  },
  {
    label: "暂停项目",
    value: 0,
    key: "pause"
  },
  {
    label: "预期项目",
    value: 0,
    key: "expected",
    icon: riskWarning
  }
]);
function getCardsData() {
  // TODO: 调用接口获取数据
  setTimeout(() => {
    const data = {
      projectTotal: 126,
      notStart: 7,
      inProgress: 85,
      online: 24,
      initialAcceptance: 56,
      finalAcceptance: 35,
      pause: 44,
      expected: 7
    };
    cardConfig.value.forEach(item => {
      item.value = data[item.key];
    });
  }, 300);
}
getCardsData();
function handleProjectTabClick(value: string) {
  currentTab.value = value;
}

const projectOption = ref({
  border: true,
  align: "center",
  menuAlign: "center",
  menu: false,
  refreshBtn: false,
  searchShowBtn: false,
  columnBtn: false,
  addBtn: false,
  gridBtn: false,
  searchMenuSpan: 6,
  searchLabelWidth: "auto",
  column: tableColumns
});
</script>

<style scoped></style>
