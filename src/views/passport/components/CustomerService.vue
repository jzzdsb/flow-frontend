<template>
  <div class="ai-assistant-container">
    <el-dropdown placement="top">
      <img
        v-show="showButton"
        class="trigger-btn"
        :src="IconAiBot"
        @click="clickMenu()"
      />
      <!-- 悬浮触发按钮 -->
      <!-- <el-button
        v-show="showButton"
        class="trigger-btn"
        type="primary"
        :icon="ChatRound"
        circle
      />
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item
            v-for="scene in scenes"
            :key="scene.value"
            @click="clickMenu(scene.url)"
          >
            {{ scene.label }}
          </el-dropdown-item>
        </el-dropdown-menu>
      </template> -->
    </el-dropdown>

    <!-- 聊天对话框 -->
    <el-dialog
      v-model="chatVisible"
      style="border-radius: 8px"
      :title="selectedScene?.label"
      width="60%"
      top="5vh"
      class="chat-dialog"
      @closed="handleDialogClose"
    >
      <el-tabs v-model="activeName" type="card" class="custom-tabs">
        <el-tab-pane
          v-for="tab in scenes"
          :key="tab.value"
          :label="tab.label"
          :name="tab.value"
        >
          <iframe :src="tab.url" class="chat-iframe" frameborder="0" />
        </el-tab-pane>
      </el-tabs>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import IconAiBot from "@/assets/appcenter/icon_ai_bot.png";
import { onMounted } from "vue";
import { message } from "@/utils/message";

const activeName = ref("");
const scenes = ref([
  {
    label: "业务系统推荐匹配",
    value: "scenes02",
    url: "http://117.187.213.87:11081/chat/yQUZVaXWFncxCodY"
  },
  {
    label: "企业数据填报指引",
    value: "scenes01",
    url: "http://117.187.213.87:11081/chat/JEZf3RYXlEH6exBS"
  },
  {
    label: "监管政策解读",
    value: "scenes03",
    url: "http://117.187.213.87:11081/chat/51Bc0m0Uin5oLugc"
  },
  {
    label: "智能报告生成",
    value: "scenes04",
    url: ""
  }
]);

const emits = defineEmits(["tab-change"]);

// 标签页切换处理
const handleTabChange = tabName => {
  emits("tab-change", tabName);
};

const chatVisible = ref(false);
const showButton = ref(true);
const selectedScene = ref(null);

onMounted(() => {
  scenes.value = scenes.value.filter(item => {
    return item.url.includes("http");
  });
  activeName.value = scenes.value[0].value;
});

const clickMenu = () => {
  message("该场景正在开发中", { type: "info" });
  // chatVisible.value = !chatVisible.value;
  // showButton.value = false;

  // if (url) {
  //   difyUrl.value = url;
  //   chatVisible.value = !chatVisible.value;
  //   showButton.value = false;
  // } else {
  //   message("该场景正在开发中", { type: "info" });
  // }
};

const handleDialogClose = () => {
  chatVisible.value = false;
  showButton.value = true;
  selectedScene.value = null;
};

defineExpose({ clickMenu });
</script>

<style scoped>
/* 保持原有样式不变 */
.ai-assistant-container {
  position: fixed;
  right: 40px;
  bottom: 40px;
  z-index: 2000;
}

.trigger-btn {
  width: 66px;
  height: 66px;
}

.trigger-btn:hover {
  transform: scale(1.1);
}

.scene-menu {
  padding: 8px 0;
}

.scene-item {
  padding: 12px 16px;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 14px;
  color: #606266;
}

.scene-item:hover {
  background: #f5f7fa;
  color: var(--el-color-primary);
}

.chat-dialog {
  border-radius: 12px;

  :deep(.el-dialog__header) {
    border-bottom: 1px solid #eee;
    margin-right: 0;
  }
}

.chat-iframe {
  width: 100%;
  height: 70vh;
  min-height: 400px;
  border-radius: 0 0 8px 8px;
}
</style>

<style>
/* 调整弹出层样式 */
.scene-menu-popover.el-popover {
  margin-top: -10px !important; /* 微调垂直位置 */
  transform-origin: right center;
}

/* 添加箭头位置调整 */
.scene-menu-popover .el-popper__arrow {
  right: -6px !important;
  left: auto !important;
  top: 12px !important;
}

.custom-tabs {
  /* 灰色背景 */
  background-color: #f2f5fd;
  margin-top: 10px;
  /* 无边框 */
  border: none;
  /* 去除ElementPlus默认的底部边框 */
  .el-tabs__nav-wrap::after {
    background-color: transparent;
  }
  /* 使tab项居中 */
  .el-tabs__nav {
    margin: 0 auto;
  }
  /* 自定义标签页样式 */
  .el-tabs__item {
    color: #606266;
    font-weight: 500;
    padding: 0 25px;
    height: 40px;
    line-height: 40px;
    /* 去除默认边框 */
    border: none !important;
    /* 平滑过渡效果 */
    transition: all 0.3s ease;
  }
  /* 激活状态样式 */
  .el-tabs__item.is-active {
    color: #536dfe;
    background-color: #fff;
    border-radius: 4px 4px 0 0;
    box-shadow: 0 -2px 3px rgba(0, 0, 0, 0.05);
  }
  /* 悬停状态样式 */
  .el-tabs__item:hover {
    color: #536dfe;
  }
  /* 标签页内容区域 */
  .el-tabs__content {
    padding: 15px;
    background-color: #fff;
    border-radius: 0 0 4px 4px;
    box-shadow: 0 2px 3px rgba(0, 0, 0, 0.05);
  }
}
</style>
