<template>
  <div class="system-message-container">
    <el-card class="message-card">
      <!-- 头部标题区域 -->
      <div class="card-header">
        <div class="title-wrapper">
          <span class="title">通知公告</span>
          <!-- 未读消息数量 -->
          <!-- <el-badge
            :value="unreadCount"
            class="ml-2"
            :hidden="unreadCount === 0"
          /> -->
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

      <!-- 消息列表 -->
      <div class="message-list">
        <el-empty
          v-if="messages.length === 0"
          description="暂无消息"
          image="empty"
        />

        <el-scrollbar v-else class="scroll-container">
          <div class="message-items">
            <el-card
              v-for="message in messageList"
              :key="message.id"
              class="message-item"
              :class="{ 'unread-message': message.status == 0 }"
              shadow="never"
              @click="handleMessageClick(message)"
            >
              <div class="message-content">
                <div class="message-header">
                  <h3 class="message-title">
                    {{ message.messageTitle }}
                    <span v-if="!message.read" class="unread-dot" />
                  </h3>
                  <span class="message-date">{{
                    formatDate(message.updateTime)
                  }}</span>
                </div>
                <p class="message-body">{{ message.messageContent }}</p>
              </div>
            </el-card>
          </div>
        </el-scrollbar>
      </div>
    </el-card>

    <NoticeDetailDialog
      v-model="dialogVisible"
      :notice-title="notice.title"
      :notice-content="notice.content"
      :notice-time="notice.time"
      :file-list="fileList"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { getPage, getMessageFile } from "@/api/passport/sysmessage";
import { useRouter } from "vue-router";
import NoticeDetailDialog from "./NoticeDetailDialog.vue";

const dialogVisible = ref(false);

const notice = ref({
  title: "",
  content: "",
  time: ""
});

const showNotice = () => {
  dialogVisible.value = true;
};

const router = useRouter();
const messageList = ref([]);
const pageCurrent = ref(1);
const pages = ref(1);
const LOCAL_STORAGE_KEY = "readMessageIds";
const LOACL_UPDATATIME_KEY = "time";

onMounted(() => {
  // 获取已读消息
  let ids = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || "[]");
  // 获取时间
  let time = localStorage.getItem(LOACL_UPDATATIME_KEY) || "";
  getPage({
    current: pageCurrent.value,
    size: 20
  }).then(res => {
    messageList.value = res.data.records || [];
    pages.value = res.data.pages;
    // 比对并设置已读
    messageList.value.forEach(msg => {
      if (ids.includes(msg.id)) {
        msg.status = 1;
        msg.read = true;
      }
    });

    const currentIds = messageList.value.map(msg => msg.id);
    ids = ids.filter(id => currentIds.includes(id));
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(ids));

    if (res.data.records && res.data.records.length > 0) {
      // 判断最新一条时间是否比当前时间大
      const latestRecord = res.data.records[0];
      if (latestRecord && latestRecord.updateTime) {
        if (time == "" || latestRecord.updateTime > time) {
          handleMessageClick(res.data.records[0]);
          localStorage.setItem(LOACL_UPDATATIME_KEY, latestRecord.updateTime);
        }
      }
    }
  });
});

// 模拟消息数据
const messages = ref([
  {
    id: 1,
    title: "系统升级通知",
    content:
      "系统将于本周日凌晨2点进行例行维护升级，预计维护时间为4小时，届时系统将暂停服务，请您提前做好工作安排。",
    date: "2025-05-10",
    read: false
  },
  {
    id: 2,
    title: "新功能上线公告",
    content:
      "我们很高兴地通知您，平台已上线数据可视化分析功能，您可以在数据分析模块查看详细的业务报表和图表。",
    date: "2025-05-08",
    read: false
  },
  {
    id: 3,
    title: "安全提醒",
    content:
      "您的账号于2025年5月7日在异地登录，如果不是您本人操作，请立即修改密码并联系客服。",
    date: "2025-05-07",
    read: true
  },
  {
    id: 4,
    title: "使用指南更新",
    content:
      "平台使用指南已更新至最新版本，您可以在帮助中心查看，包含了更多实用技巧和常见问题解答。",
    date: "2025-05-05",
    read: true
  },
  {
    id: 5,
    title: "数据备份完成",
    content: "您的个人数据已于2025年5月3日完成自动备份，备份文件将保存30天。",
    date: "2025-05-03",
    read: true
  }
]);

// 计算未读消息数量
const unreadCount = computed(() => {
  return messageList.value.filter(item => !item.read).length;
});

// 格式化日期
const formatDate = dateStr => {
  const date = new Date(dateStr);
  return date.toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
};

const fileList = ref([]);

// 处理消息点击
const handleMessageClick = message => {
  // 标记为已读
  if (message.status == 0) {
    message.status = 1;
    message.read = true;
    // 存储到 localStorage
    let ids = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || "[]");
    if (!ids.includes(message.id)) {
      ids.push(message.id);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(ids));
    }
  }
  fileList.value = [];
  if (message.fileId) {
    const fileIdList = message.fileId.split(",");
    fileIdList.forEach(fileId => {
      getMessageFile(fileId).then(response => {
        fileList.value.push(response.data);
      });
    });
  }
  notice.value.title = message.messageTitle;
  notice.value.content = message.messageContent;
  notice.value.time = message.updateTime;
  showNotice();
};

// 处理查看更多
const handleViewMore = () => {
  router.push("/backendmanage/messagecenter/sysmessage");
};

/* const loadMore = direction => {
  if (direction == "bottom") {
    if (pageCurrent.value < pages.value) {
      pageCurrent.value++;
      getPage({
        current: pageCurrent.value,
        size: 20,
        messageType: 1
      }).then(res => {
        messageList.value.concat(res.data.records || []);
        pages.value = res.data.pages;
      });
    }
  }
}; */
// 模拟加载效果
onMounted(() => {
  // 这里可以添加实际的数据加载逻辑
});
</script>

<style scoped>
.system-message-container {
  width: 100%;
}

.message-card {
  height: 380px;
  border-radius: 12px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 6px 24px rgba(0, 0, 0, 0.12);
  }
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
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
  font-size: 16px;
}

.message-list {
  padding: 0;
}

.scroll-container {
  height: 300px;
}

.message-items {
  padding: 10px 0;
}

.message-item {
  margin-bottom: 10px;
  border-radius: 10px;
  transition: all 0.2s;
  cursor: pointer;

  &:hover {
    background-color: #f5f7fa;
    transform: translateY(-2px);
  }

  &.unread-message {
    border-left: 3px solid #409eff;
    background-color: #fafafa;
  }
}

.message-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.message-title {
  font-size: 15px;
  font-weight: 500;
  color: #303133;
  margin: 0;
  position: relative;
  max-width: 85%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.unread-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  background-color: #ff4d4f;
  border-radius: 50%;
  margin-left: 6px;
  vertical-align: middle;
}

.message-date {
  font-size: 13px;
  color: #909399;
}

.message-body {
  font-size: 14px;
  color: #606266;
  margin: 0;
  line-height: 1.5;
  max-height: 3em;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-box-orient: vertical;
}
</style>
