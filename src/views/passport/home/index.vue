<template>
  <div class="home-container">
    <el-row :gutter="24">
      <el-col :span="5" style="height: 330px">
        <!-- 顶部用户信息栏 -->
        <div class="user-info-bar">
          <div class="user-welcome">
            <span class="welcome-text">{{ userInfo.nickName || userInfo.username }}，{{
              getTimeShow()
            }}</span>
          </div>
          <img :src="HomeBotImg" style="
              height: 96px;
              width: 205px;
              align-self: flex-end;
              margin-right: 20px;
              margin-bottom: -20px;
            " @click="customerServiceRef.clickMenu" />
          <div class="count-view" @click="jumpToPage('/workflow/my')">
            <el-row>
              <img :src="MessageCountImg" style="width: 50px; height: 50px; align-self: center" />
              <div class="count-text-view">
                <span>发起审批</span>
                <span style="font-weight: bold">{{ messageCount }}</span>
              </div>
            </el-row>

            <img :src="ArrowImg" style="width: 16px; height: 16px" />
          </div>

          <div class="count-view" @click="jumpToPage('/workflow/todo')">
            <el-row>
              <img :src="ProcessCountImg" style="width: 50px; height: 50px; align-self: center" />
              <div class="count-text-view">
                <span>待办审批</span>
                <span style="font-weight: bold">{{ todoCount }}</span>
              </div>
            </el-row>
            <img :src="ArrowImg" style="width: 16px; height: 16px" />
          </div>
        </div>
      </el-col>
      <el-col :span="12">
        <!-- Banner区域 -->
        <div class="banner-section">
          <el-carousel height="330px" style="border-radius: 10px">
            <el-carousel-item v-for="item in bannerList" :key="item.id">
              <img :src="item.imageUrl" :alt="item.title" class="banner-image" />
            </el-carousel-item>
          </el-carousel>
        </div>
      </el-col>

      <el-col :span="7">
        <!-- 常用应用列表 -->
        <div class="app-section">
          <el-row justify="space-between">
            <h2 class="section-title">常用应用</h2>
            <el-button type="text" size="small" class="more-btn" @click="handleViewMore">
              更多 <i class="fa fa-angle-right ml-1" />
            </el-button>
          </el-row>

          <el-row :gutter="24">
            <el-col v-for="app in appList" :key="app.id" :span="8">
              <div class="app-item" :style="{
                opacity: app.monitorStatus == 1 ? 0.6 : 1
              }" @click="handleAppClick(app)">
                <el-icon :size="35" class="app-icon">
                  <component :is="app.icon" v-if="app.id > 0 && app.id < 10" />
                  <img v-else :src="app.icon" style="border-radius: 50%" />
                </el-icon>
                <span class="app-name">{{ app.name }}</span>
              </div>
            </el-col>
          </el-row>
        </div>
      </el-col>
    </el-row>

    <el-row :gutter="24">
      <el-col :span="17">
        <!-- 任务管理 -->
        <div class="task-section">
          <h2 class="section-title">审批任务</h2>
          <el-tabs v-model="activeTaskTab" @tab-change="handleClick">
            <el-tab-pane label="我的待办" name="todo">
              <el-table :data="data.todoPage.list" style="width: 100%; height: 230px">
                <el-table-column prop="processDefinitionKey" label="流程编码" />
                <el-table-column prop="title" label="标题" />
                <el-table-column prop="applicantName" label="发起人" />
                <el-table-column prop="taskName" label="任务节点" />
                <el-table-column prop="status" label="状态">
                  <template #default="scope">
                    <el-tag type="primary">{{ scope.row.status }}</el-tag>
                  </template>
                </el-table-column>
                <el-table-column prop="createTime" label="开始时间" />
                <el-table-column prop="duration" label="耗时">
                  <template #default="scope">
                    <div>
                      {{ formatDuration({ row: scope.row }) }}
                    </div>
                  </template>
                </el-table-column>
                <el-table-column label="操作" width="80" fixed="right">
                  <template #default="scope">
                    <el-button type="primary" size="small" @click="dealTask('todo', scope.row)">
                      处理
                    </el-button>
                  </template>
                </el-table-column>
                <template #empty>
                  <el-image style="width: 150px; height: 150px" :src="Empty" fit="cover" />
                </template>
              </el-table>
            </el-tab-pane>
            <el-tab-pane label="我的发起" name="my">
              <el-table :data="data.myProcessPage.list" style="width: 100%; height: 230px">
                <el-table-column prop="processDefinitionKey" label="流程编码" />
                <el-table-column prop="title" label="标题" />
                <el-table-column prop="currentTaskName" label="当前任务节点" />
                <el-table-column prop="status" label="状态">
                  <template #default="scope">
                    <component :is="renderStatus({ row: scope.row })" />
                  </template>
                </el-table-column>
                <el-table-column prop="startTime" label="开始时间" />
                <el-table-column prop="endTime" label="结束时间" />
                <el-table-column prop="duration" label="耗时">
                  <template #default="scope">
                    <div>
                      {{ formatDuration({ row: scope.row }) }}
                    </div>
                  </template>
                </el-table-column>
                <el-table-column label="操作" width="80" fixed="right">
                  <template #default="scope">
                    <el-button type="primary" size="small" @click="dealTask('my', scope.row)">
                      处理
                    </el-button>
                  </template>
                </el-table-column>
                <template #empty>
                  <el-image style="width: 150px; height: 150px" :src="Empty" fit="cover" />
                </template>
              </el-table>
            </el-tab-pane>
            <el-tab-pane label="我的已办" name="done">
              <el-table :data="data.donePage.list" style="width: 100%; height: 230px">
                <el-table-column prop="processDefinitionKey" label="流程编码" />
                <el-table-column prop="title" label="标题" />
                <el-table-column prop="applicant" label="发起人" />
                <el-table-column prop="taskName" label="任务节点" />
                <el-table-column prop="status" label="状态">
                  <template #default="scope">
                    <component :is="renderStatus({ row: scope.row })" />
                  </template>
                </el-table-column>
                <el-table-column prop="startTime" label="开始时间" />
                <el-table-column prop="endTime" label="结束时间" />
                <el-table-column prop="duration" label="耗时">
                  <template #default="scope">
                    <div>
                      {{ formatDuration({ row: scope.row }) }}
                    </div>
                  </template>
                </el-table-column>
                <el-table-column label="操作" width="80" fixed="right">
                  <template #default="scope">
                    <el-button type="primary" size="small" @click="dealTask('done', scope.row)">
                      处理
                    </el-button>
                  </template>
                </el-table-column>
                <template #empty>
                  <el-image style="width: 150px; height: 150px" :src="Empty" fit="cover" />
                </template>
              </el-table>
            </el-tab-pane>
            <el-tab-pane label="抄送我的" name="mycc">
              <el-table :data="data.myccPage.list" style="width: 100%; height: 230px">
                <el-table-column prop="processDefinitionKey" label="流程编码" />
                <el-table-column prop="title" label="标题" />
                <el-table-column prop="ccUserName" label="发起人" />
                <el-table-column prop="status" label="状态">
                  <template #default="scope">
                    <component :is="renderStatus({ row: scope.row })" />
                  </template>
                </el-table-column>
                <el-table-column prop="processStartTime" label="开始时间" />
                <el-table-column prop="processEndTime" label="结束时间" />
                <el-table-column label="操作" width="80" fixed="right">
                  <template #default="scope">
                    <el-button type="primary" size="small" @click="dealTask('mycc', scope.row)">
                      处理
                    </el-button>
                  </template>
                </el-table-column>
                <template #empty>
                  <el-image style="width: 150px; height: 150px" :src="Empty" fit="cover" />
                </template>
              </el-table>
            </el-tab-pane>
          </el-tabs>
        </div>
      </el-col>

      <el-col :span="7">
        <SystemMessage />
      </el-col>
    </el-row>

    <el-row :gutter="24">
      <el-col :span="24">
        <!-- 企业资讯 -->
        <div class="news-section">
          <h2 class="section-title">企业资讯</h2>
          <EnterpriseNews :page-size="4" />
        </div>
      </el-col>

      <!-- <el-col :span="7">
        <RiskWarning />
      </el-col> -->
    </el-row>
    <el-dialog v-model="visibleApp" style="border-radius: 10px" width="400px" align-center :close-on-click-modal="false"
      :close-on-press-escape="false" class="notice-detail-dialog">
      <template #header>
        <h2 class="dialog-header-cls">系统通知</h2>
      </template>
      <div class="dialog-content-cls">
        {{ appContent }}
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="visibleApp = false">
            确认
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive } from "vue";
import { useI18n } from "@/locales/setupI18n";
const { $t } = useI18n();
import { useUserStoreHook } from "@/store/modules/user";
import { useRouter, useRoute } from "vue-router";
import HomeBackImg from "@/assets/appcenter/home_back.png";
import HomeBotImg from "@/assets/appcenter/bg_home_bot.png";
import MessageCountImg from "@/assets/appcenter/icon_message_count.png";
import ProcessCountImg from "@/assets/appcenter/icon_process_count.png";
import ArrowImg from "@/assets/appcenter/icon_arrow.png";
import SystemMessage from "@/views/passport/components/SystemMessage.vue";
import RiskWarning from "@/views/passport/components/RiskWarning.vue";
import EnterpriseNews from "@/views/passport/components/EnterpriseNews.vue";
import Banner01 from "@/assets/appcenter/banner01.png";
import Banner02 from "@/assets/appcenter/banner02.png";
import Banner03 from "@/assets/appcenter/banner03.png";
import Empty from "@/assets/appcenter/empty.png";
import { saveUserApp } from "@/api/passport/workbench";
import { getPage as getMsgPage } from "@/api/passport/permessage";
import {
  getPage as getTodoPage,
  getList,
  todoListStatus
} from "@/api/passport/todoinfo";
import { getPage as getArticlePage } from "@/api/passport/portalarticleinfo";
import { getCommonApp } from "@/api/passport/appinfomanage";
import { authorize, getClient } from "@/api/upms/client";
import {
  getTodoList,
  getMyProcessList,
  getDoneList,
  getMyCCList
} from "@/api/upms/workflow";
import { filterForm } from "@/utils/gcbd-util";
import { renderStatus, formatDuration } from "@/views/upms/workflow/data.ts";
// 获取用户信息
const userInfo = useUserStoreHook().userInfo;

const router = useRouter();
const route = useRoute();
const messageCount = ref(0);
const todoCount = ref(0);
const articleList = ref([]);
const todoListObj = ref({});
const customerServiceRef = ref();
const roleAll = ref(false);
const appContent = ref("");

const data = reactive({
  todoPage: {
    current: 1,
    size: 20,
    total: 1,
    list: []
  },
  myProcessPage: {
    current: 1,
    size: 20,
    total: 1,
    list: []
  },
  donePage: {
    current: 1,
    size: 20,
    total: 1,
    list: []
  },
  myccPage: {
    current: 1,
    size: 20,
    total: 1,
    list: []
  }
});
// 在脚本中：更新函数 todoGet，让它同时更新 todoCount
const todoGet = () => {
  getTodoList(
    filterForm({
      current: data.todoPage.current,
      size: data.todoPage.size
    })
  )
    .then(response => {
      data.todoPage.list = response.data.records;
      data.todoPage.total = response.data.total;
      // 关键：将“待办审批”计数与“我的待办”总数保持一致
      todoCount.value = response.data.total;
    })
    .catch(err => {
      console.log(err);
    });
};
onMounted(() => {
  todoGet();

  // 发起审批数：读取我发起接口 total
  getMyProcessList(
    filterForm({
      current: 1,
      size: 1
    })
  ).then(res => {
    messageCount.value = res.data.total;
  });

  // 保留其他加载逻辑
  getArticlePage({ current: 1, size: 20 }).then(res => {
    articleList.value = res.data?.records || [];
  });
  getCommonApp().then(res => {
    res.data.map(item => {
      if (item.delFlag == 0 && item.enable == 1)
        appList.value.push({
          id: item.id,
          name: item.name,
          icon: item.icon,
          code: item.code,
          url: item.url
        });
    });
  });

  // 移除：getList 覆盖 todoCount
  // getList().then(res => {
  //   todoCount.value = res.data.pendingCount;
  //   todoListObj.value = res.data.todos;
  // });
});

const MyProcessListGet = () => {
  getMyProcessList(
    filterForm({
      current: data.myProcessPage.current,
      size: data.myProcessPage.size
    })
  )
    .then(response => {
      data.myProcessPage.list = response.data.records;
      data.myProcessPage.total = response.data.total;
    })
    .catch(err => {
      console.log(err);
    });
};
const getDoneListGet = () => {
  getDoneList(
    filterForm({
      current: data.donePage.current,
      size: data.donePage.size
    })
  )
    .then(response => {
      data.donePage.list = response.data.records;
      data.donePage.total = response.data.total;
    })
    .catch(err => {
      console.log(err);
    });
};
const myCCListGet = () => {
  getMyCCList(
    filterForm({
      current: data.myccPage.current,
      size: data.myccPage.size
    })
  )
    .then(response => {
      data.myccPage.list = response.data.records;
      data.myccPage.total = response.data.total;
    })
    .catch(err => {
      console.log(err);
    });
};

const visibleApp = ref(false);
// Banner数据
const bannerList = ref([
  {
    id: 1,
    imageUrl: Banner01,
    title: "Banner 1"
  },
  {
    id: 2,
    imageUrl: Banner02,
    title: "Banner 2"
  },
  {
    id: 3,
    imageUrl: Banner03,
    title: "Banner 3"
  }
]);

// 应用列表
const appList = ref([]);

// 任务管理
const activeTaskTab = ref("todo");
const handleClick = value => {
  switch (value) {
    case "todo":
      activeTaskTab.value = "todo";
      todoGet();
      break;
    case "my":
      activeTaskTab.value = "my";
      MyProcessListGet();
      break;
    case "done":
      activeTaskTab.value = "done";
      getDoneListGet();
      break;
    case "mycc":
      activeTaskTab.value = "mycc";
      myCCListGet();
      break;
  }
};
const todoTasks = ref([
  { id: 1, title: "完成项目报告", deadline: "2024-01-20", priority: "高" },
  { id: 2, title: "客户会议准备", deadline: "2024-01-18", priority: "中" },
  { id: 3, title: "系统测试", deadline: "2024-01-25", priority: "低" }
]);

const doneTasks = ref([
  { id: 4, title: "周报提交", completionDate: "2024-01-15", status: "已完成" },
  { id: 5, title: "项目评审", completionDate: "2024-01-14", status: "已完成" }
]);

const overdueTasks = ref([
  { id: 6, title: "季度总结", deadline: "2024-01-10", overdueDays: 5 },
  { id: 7, title: "培训材料准备", deadline: "2024-01-12", overdueDays: 3 }
]);

// 处理常用应用查看更多
const handleViewMore = () => {
  router.push("/workbench");
};

// function matchRoleNames(roleIds, roles) {
//   const matchedRoleNames = new Set();
//   const roleMap = new Map(roles.map(role => [role.id, role]));

//   roleIds.forEach(id => {
//     const role = roleMap.get(id);
//     if (role) {
//       matchedRoleNames.add(role.roleName);
//     }
//   });

//   return Array.from(matchedRoleNames);
// }

// 方法
const handleAppClick = app => {
  // if (app.monitorStatus == 1 && roleAll.value == false) {
  //   visibleApp.value = true;
  //   return;
  // }
  console.log("点击应用:", app.id);
  if (app.id == 1) {
    router.push("/workbench");
  } else if (app.id == 2) {
    router.push("/sys/tool/develop/gen");
  } else if (app.id == 3) {
    router.push("/info/index");
  } else if (app.id == 4) {
    router.push("/backendmanage/messagecenter/permessage");
  } else if (app.id == 5) {
    router.push("/backendmanage/contentmanage/infomanage");
  } else {
    if (app) {
      saveUserApp({ applicationId: app.id }).then();
      jumpTo(app);
    }
  }
};

const jumpTo = app => {
  console.log("app: ", JSON.stringify(app));
  // 底座内部应用时，跳转到对应路由
  if (app.url.includes("path:")) {
    const url = app.url.split("path:")[1];
    if (url.split("/") && url.split("/").length > 0) {
      const sysPreSessionKey = url.split("/")[1];
      localStorage.setItem(`${sysPreSessionKey}OpenSysName`, app.name);
    }
    const resolvedUrl = router.resolve(url); // 解析路由
    window.open(resolvedUrl.href, "_blank"); // 在新窗口打开完整URL
    return;
  }

  getClient(app.code).then(response => {
    if (response.data) {
      authorize({
        response_type: "code",
        client_id: response.data.id,
        redirect_uri: response.data.webServerRedirectUri,
        scope: response.data.scope
      }).then(res => {
        if (res?.data?.redirectUrl) {
          window.open(res.data.redirectUrl, "_blank");
        } else {
          console.log("授权失败");
        }
      });
    } else {
      window.open(app.url, "_blank");
    }
  });
};

const jumpToPage = url => {
  router.push(url);
};

// 方法
const dealTask = (value, row) => {
  console.log(value, "value");
  switch (value) {
    case "todo":
      router.push({ path: "/workflow/todo", query: { title: row.title } });
      break;
    case "my":
      router.push({ path: "/workflow/my", query: { title: row.title } });
      break;
    case "done":
      router.push({ path: "/workflow/done", query: { title: row.title } });
      break;
    case "mycc":
      router.push({ path: "/workflow/mycc", query: { title: row.title } });
      break;
  }
};

const getPriorityType = priority => {
  const types = {
    0: "info",
    1: "warning",
    2: "danger"
  };
  return types[priority] || "info";
};

const getPriorityTypeString = priority => {
  const types = {
    0: "低",
    1: "中",
    2: "高"
  };
  return types[priority] || "低";
};

function getTimeShow() {
  let title = "";
  const now = new Date(),
    hour = now.getHours();
  if (hour < 6) {
    title = $t("welcome.welcome.time1");
  } else if (hour < 9) {
    title = $t("welcome.welcome.time2");
  } else if (hour < 12) {
    title = $t("welcome.welcome.time3");
  } else if (hour < 14) {
    title = $t("welcome.welcome.time4");
  } else if (hour < 17) {
    title = $t("welcome.welcome.time5");
  } else if (hour < 19) {
    title = $t("welcome.welcome.time6");
  } else if (hour < 22) {
    title = $t("welcome.welcome.time7");
  } else {
    title = $t("welcome.welcome.time8");
  }
  return title;
}
</script>

<style scoped>
.home-container {
  width: 100%;
  padding: 20px 40px 20px 40px;
  overflow-y: auto;
}

.user-info-bar {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding-top: 20px;
  padding-left: 20px;
  padding-right: 20px;
  border-radius: 10px;
  background-image: url("@/assets/appcenter/bg_home_userinfo.png");
  background-size: cover;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);

  .count-view {
    width: 100%;
    height: 75px;
    padding: 10px;
    display: flex;
    justify-content: space-between;
    flex-direction: row;
    align-items: center;
    border-radius: 8px;
    background-color: white;
    margin-bottom: 20px;
  }

  .count-text-view {
    display: flex;
    font-size: 18px;
    padding: 10px;
    flex-direction: column;
  }
}

.user-welcome {
  display: flex;
  align-items: center;
  gap: 10px;
}

.welcome-text {
  font-size: 20px;
  font-weight: bold;
}

.message-info {
  display: flex;
  gap: 20px;
}

.message-badge {
  margin-right: 20px;
}

.banner-section {
  border-radius: 10px;
  height: 100%;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.banner-image {
  width: 100%;
  height: 100%;
  object-fit: fill;
}

.main-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.section-title {
  margin-bottom: 20px;
  font-size: 20px;
  font-weight: bold;
  color: #303133;
}

.app-section {
  height: 330px;
  overflow-y: scroll;
  background-color: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.app-item {
  height: 95px;
  background-color: #f1f4ff;
  padding: 10px;
  display: flex;
  padding-top: 10px;
  border-radius: 8px;
  flex-direction: column;
  align-items: center;
  margin-bottom: 30px;
  cursor: pointer;
  transition: all 0.3s;
}

.app-item:hover {
  background-color: #f5f7fa;
}

.app-icon {
  margin-bottom: 10px;
  color: #409eff;
}

.app-name {
  font-size: 12px;
}

.news-section {
  height: 450px;
  background-color: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.news-card {
  margin-bottom: 20px;
  transition: all 0.3s;
}

.news-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.news-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.news-content {
  width: 100%;
  padding: 15px;
  background-color: #606266;
}

.news-content h3 {
  margin: 0 0 10px 0;
  font-size: 16px;
  color: #303133;
}

.news-content p {
  margin: 0 0 10px 0;
  font-size: 14px;
  color: #606266;
  line-height: 1.5;
}

.news-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #909399;
  font-size: 12px;
}

.task-section {
  background-color: white;
  height: 380px;
  padding: 20px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  border-radius: 10px;
}

.more-btn {
  font-size: 16px;
}
</style>
