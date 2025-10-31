<template>
  <el-dialog
    v-model="dialogVisible"
    title="附件预览"
    :width="isFullscreen ? '100vw' : '60%'"
    :before-close="handleClose"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    :class="['preview-dialog', { 'fullscreen-dialog': isFullscreen }]"
    :style="isFullscreen ? { margin: '0', top: '0', transform: 'none' } : {}"
    :append-to-body="true"
  >
    <template #header="{ close, titleId, titleClass }">
      <div class="dialog-header">
        <span :id="titleId" :class="titleClass">附件预览</span>
        <div class="header-actions">
          <el-button
            type="text"
            @click="toggleFullscreen"
            class="fullscreen-btn"
            :title="isFullscreen ? '退出全屏' : '全屏显示'"
          >
            <el-icon>
              <FullScreen v-if="!isFullscreen" />
              <ScaleToOriginal v-else />
            </el-icon>
          </el-button>
        </div>
      </div>
    </template>

    <!-- Word文档预览 -->
    <VueOfficeDocx
      :src="src"
      :class="['w-full', 'preview-content', { 'fullscreen-content': isFullscreen }]"
      v-if="fileType == 'docx' || fileType == 'doc'"
      @error="errorHandler"
    />
    <!-- Excel文档预览 -->
    <div
      :class="['excel-container', { 'fullscreen-excel-container': isFullscreen }]"
      v-if="fileType == 'xlsx' || fileType == 'xls'"
    >
      <VueOfficeExcel
        :src="src"
        :class="['w-full', 'excel-preview', { 'fullscreen-excel': isFullscreen }]"
        @error="errorHandler"
        :options="excelOptions"
      />
    </div>
    <!-- PDF预览 -->
    <iframe
      :src="src"
      class="w-full preview-content"
      :class="{ 'fullscreen-content': isFullscreen }"
      style="border: none;"
      v-if="fileType == 'pdf'"
      type="application/pdf"
    ></iframe>
    <!-- 图片预览 -->
    <div class="image-preview" :class="{ 'fullscreen-image': isFullscreen }" v-if="isImageType(fileType)">
      <img :src="src" alt="图片预览" class="preview-image" />
    </div>
    <!-- 文本文件预览 -->
    <div class="text-preview" :class="{ 'fullscreen-text': isFullscreen }" v-if="isTextType(fileType)">
      <pre class="text-content">{{ textContent }}</pre>
    </div>
  </el-dialog>
</template>

<script setup lang="ts">
import VueOfficeDocx from '@vue-office/docx/lib/v3/vue-office-docx.mjs'
import '@vue-office/docx/lib/v3/index.css'
import VueOfficeExcel from '@vue-office/excel/lib/v3/vue-office-excel.mjs'
import '@vue-office/excel/lib/v3/index.css'
import { useMessage } from '@/hooks/web/useMessage'
import { ref, nextTick, computed } from 'vue'
import { FullScreen, ScaleToOriginal } from '@element-plus/icons-vue'

const message = useMessage()
// 文件src
let src = ref<any>('')
// 文件类型
let fileType = ref('')
// 抽屉开关
let dialogVisible = ref(false)
// 全屏状态
let isFullscreen = ref(false)
// 文本内容（用于文本文件预览）
let textContent = ref('')

// Excel组件配置
const excelOptions = computed(() => ({
  // 强制重新计算尺寸
  resize: isFullscreen.value,
  // 自适应容器大小
  fitToContainer: true
}))

const errorHandler = () => {
  message.warning('文件格式不正确或文件已损坏，请尝试下载文件进行查看')
}

// 切换全屏状态
const toggleFullscreen = async () => {
  isFullscreen.value = !isFullscreen.value
  // 等待DOM更新后重新计算高度
  await nextTick()
  // 触发Excel组件重新渲染
  if (fileType.value === 'xlsx' || fileType.value === 'xls') {
    // 强制触发resize事件
    setTimeout(() => {
      window.dispatchEvent(new Event('resize'))
    }, 100)
  }
}

// 判断是否为图片类型
const isImageType = (type: string): boolean => {
  const imageTypes = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp']
  return imageTypes.includes(type.toLowerCase())
}

// 判断是否为文本类型
const isTextType = (type: string): boolean => {
  const textTypes = ['txt', 'json', 'xml', 'csv', 'log']
  return textTypes.includes(type.toLowerCase())
}

// 加载文本内容
const loadTextContent = async (url: string) => {
  try {
    const response = await fetch(url)
    textContent.value = await response.text()
  } catch (error) {
    console.error('加载文本内容失败:', error)
    errorHandler()
  }
}

const open = async (type: string, url: any) => {
  dialogVisible.value = true
  fileType.value = type
  src.value = url

  // 如果是文本类型，需要加载文本内容
  if (isTextType(type)) {
    await loadTextContent(url)
  }
}

const handleClose = () => {
  dialogVisible.value = false
  isFullscreen.value = false // 重置全屏状态
  // 清理Blob URL资源，防止内存泄漏
  if (src.value && src.value.startsWith('blob:')) {
    URL.revokeObjectURL(src.value)
  }
  // 重置状态
  src.value = ''
  fileType.value = ''
  textContent.value = ''
}

defineExpose({ open })
</script>

<style scoped lang="scss">
// 预览内容统一高度
.preview-content {
  height: 70vh;
  min-height: 500px;

  // 全屏时的高度
  &.fullscreen-content {
    height: calc(100vh - 120px);
    min-height: calc(100vh - 120px);
  }
}

// Excel容器样式
.excel-container {
  width: 100%;
  height: 70vh;
  min-height: 500px;
  position: relative;

  &.fullscreen-excel-container {
    height: calc(100vh - 120px);
    min-height: calc(100vh - 120px);
  }
}

.excel-preview {
  width: 100% !important;
  height: 100% !important;

  &.fullscreen-excel {
    width: 100% !important;
    height: 100% !important;
  }
}

// 弹窗样式调整
:deep(.preview-dialog) {
  .el-dialog {
    margin: 5vh auto;
  }

  .el-dialog__body {
    padding: 10px 20px;
    max-height: 75vh;
    overflow: hidden;
  }

  // 全屏状态下的样式
  &.fullscreen-dialog {
    .el-dialog {
      width: 100vw !important;
      height: 100vh !important;
      margin: 0 !important;
      top: 0 !important;
      left: 0 !important;
      transform: none !important;
      border-radius: 0 !important;
      max-width: none !important;
      max-height: none !important;
    }

    .el-dialog__body {
      height: calc(100vh - 60px) !important;
      max-height: calc(100vh - 60px) !important;
      padding: 10px 20px;
    }
  }
}

// 自定义头部样式
.dialog-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;

  .header-actions {
    display: flex;
    align-items: center;
    gap: 8px;

    .fullscreen-btn {
      padding: 8px;
      border: none;
      background: transparent;
      cursor: pointer;
      border-radius: 4px;
      transition: background-color 0.3s;

      &:hover {
        background-color: var(--el-color-info-light-9);
      }

      .el-icon {
        font-size: 16px;
      }
    }
  }
}

// word插件
:deep(.docx-wrapper) {
  background: #fff !important;
  padding: 10px;
  height: 100% !important;
  overflow-y: auto;
}

// Excel插件深度样式调整
:deep(.vue-office-excel) {
  height: 100% !important;
  width: 100% !important;

  // Excel内部容器
  .luckysheet {
    width: 100% !important;
    height: 100% !important;
  }

  // Excel工作表容器
  .luckysheet-cell-main {
    width: 100% !important;
    height: 100% !important;
  }

  // Excel滚动容器
  .luckysheet-scrollbar-x,
  .luckysheet-scrollbar-y {
    z-index: 1;
  }
}

// 全屏时Excel特殊处理
:deep(.fullscreen-dialog .excel-container .vue-office-excel) {
  .luckysheet {
    width: 100% !important;
    height: calc(100vh - 120px) !important;
    min-height: calc(100vh - 120px) !important;
  }

  .luckysheet-cell-main {
    width: 100% !important;
    height: calc(100vh - 180px) !important;
  }
}

// 图片预览样式
.image-preview {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 70vh;

  &.fullscreen-image {
    height: calc(100vh - 120px);
  }

  .preview-image {
    max-height: 100%;
    max-width: 100%;
    object-fit: contain;
    transition: all 0.3s ease;
  }
}

// 文本预览样式
.text-preview {
  height: 70vh;
  overflow-y: auto;

  &.fullscreen-text {
    height: calc(100vh - 120px);
  }

  .text-content {
    white-space: pre-wrap;
    word-wrap: break-word;
    font-family: 'Courier New', monospace;
    font-size: 14px;
    line-height: 1.5;
    padding: 20px;
    background-color: #f5f5f5;
    border-radius: 4px;
    height: 100%;
    margin: 0;
  }
}
</style>
