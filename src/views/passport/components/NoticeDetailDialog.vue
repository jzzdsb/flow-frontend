<template>
  <el-dialog
    v-model="visible"
    style="border-radius: 10px"
    width="600px"
    :show-close="false"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    class="notice-detail-dialog"
  >
    <template #header>
      <h2 class="dialog-header-cls">{{ title }}</h2>
    </template>
    <div class="notice-content">
      <div class="notice-header">
        <h4 class="notice-title">{{ noticeTitle }}</h4>
        <div class="notice-time">
          <el-icon><Clock /></el-icon>
          <span>{{ formatTime(noticeTime) }}</span>
        </div>
      </div>

      <div class="notice-body">
        <div class="content-text" v-html="noticeContent" />
        <div v-if="fileList">
          <el-row
            v-for="(item, index) in fileList"
            :key="index"
            style="
              justify-content: right;
              margin-top: 10px;
              align-items: center;
            "
          >
            <!-- <el-col :span="2" class="flex-flex-container-item">
            <el-icon><Link /></el-icon>
          </el-col> -->
            <!-- <el-col
            :span="17"
            class="flex-flex-container-item"
            style="justify-content: right"
          > -->
            <el-tag
              style="font-weight: bold; font-size: 13px; cursor: pointer"
              @click="fileOperation(item)"
            >
              <el-icon><Link /></el-icon>
              {{ item?.name }}
            </el-tag>
            <!-- </el-col> -->
            <!-- <el-col
            :span="7"
            class="flex-flex-container-item"
            style="justify-content: left"
          > -->
            <!-- <el-button
            icon="download"
            type="primary"
            link
            @click="fileOperation(fileList)"
            >下载</el-button
          > -->
            <!-- </el-col> -->
          </el-row>
        </div>
      </div>
    </div>

    <template #footer>
      <span class="dialog-footer">
        <el-button type="primary" @click="visible = false">关闭</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, computed } from "vue";
import { Clock } from "@element-plus/icons-vue";
import { passportDownload } from "@/api/passport/sysmessage";
import { downloadBlobFile } from "@/utils/file-util";

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    default: "通知详情"
  },
  noticeTitle: {
    type: String,
    default: ""
  },
  noticeContent: {
    type: String,
    default: ""
  },
  noticeTime: {
    type: [String, Date],
    default: ""
  },
  fileList: {
    type: Array
  }
});

const emit = defineEmits(["update:modelValue"]);

const visible = computed({
  get() {
    return props.modelValue;
  },
  set(value) {
    emit("update:modelValue", value);
  }
});

const formatTime = time => {
  if (!time) return "";
  const date = new Date(time);
  return date
    .toLocaleString("zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    })
    .replace(/\//g, "-");
};

const fileOperation = file => {
  passportDownload(file.id).then(res => {
    if (res.data) {
      downloadBlobFile(res.data, file.name);
    }
  });
};
</script>

<style lang="scss" scoped>
.notice-detail-dialog {
  :deep(.el-dialog__header) {
    margin-right: 0;
    padding-bottom: 16px;
    border-bottom: 1px solid var(--el-border-color-light);
  }

  :deep(.el-dialog__body) {
    padding: 20px;
  }

  :deep(.el-dialog__footer) {
    padding-top: 16px;
    border-top: 1px solid var(--el-border-color-light);
  }
}

.notice-content {
  .notice-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
    padding-top: 12px;
    border-top: 1px dashed var(--el-border-color-light);

    .notice-title {
      margin: 0;
      font-size: 18px;
      color: var(--el-text-color-primary);
    }

    .notice-time {
      display: flex;
      align-items: center;
      font-size: 14px;
      color: var(--el-text-color-secondary);

      .el-icon {
        margin-right: 5px;
        font-size: 16px;
      }
    }
  }

  .notice-body {
    min-height: 200px;
    max-height: 500px;
    overflow-y: auto;
    line-height: 1.6;
    color: var(--el-text-color-regular);

    .content-text {
      white-space: pre-wrap;
      word-break: break-word;

      :deep(p) {
        margin: 0 0 16px 0;

        &:last-child {
          margin-bottom: 0;
        }
      }

      :deep(img) {
        max-width: 100%;
        height: auto;
        border-radius: 4px;
        margin: 8px 0;
      }
    }
  }
}

.dialog-header-cls {
  text-align: center;
}

.flex-flex-container-item {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 4px 0;
}
</style>
