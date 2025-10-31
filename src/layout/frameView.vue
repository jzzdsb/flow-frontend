<script setup lang="ts">
import { useRoute } from "vue-router";
import {
  ref,
  unref,
  watch,
  onMounted,
  nextTick,
  getCurrentInstance
} from "vue";
/**
 * FrameView 该组件主要用于菜单数据的加载
 */
defineOptions({
  name: "FrameView"
});

const props = defineProps<{
  frameInfo?: {
    frameSrc?: string;
    fullPath?: string;
  };
}>();

const loading = ref(true);
const currentRoute = useRoute();
const frameSrc = ref<string>("");
const frameRef = ref<HTMLElement | null>(null);
if (unref(currentRoute.meta)?.frameSrc) {
  frameSrc.value = unref(currentRoute.meta)?.frameSrc as string;
}
unref(currentRoute.meta)?.frameLoading === false && hideLoading();

function hideLoading() {
  loading.value = false;
}

function init() {
  nextTick(() => {
    // openLinkByTargetBlank();
    const iframe = unref(frameRef);
    if (!iframe) return;
    const _frame = iframe as any;
    if (_frame.attachEvent) {
      _frame.attachEvent("onload", () => {
        try {
          hideLoading();
        } catch (e) {
          console.log(e);
          hideLoading();
        }
      });
    } else {
      iframe.onload = () => {
        try {
          hideLoading();
        } catch (e) {
          console.log(e);
          hideLoading();
        }
      };
    }
  });
}
const { proxy } = getCurrentInstance();

function openLinkByTargetBlank() {
  // 打开新窗口
  const externalLink = frameSrc.value.indexOf("target=_blank") != -1;
  if (externalLink) {
    // frameSrc.value的target=_blank去掉
    frameSrc.value = frameSrc.value.replace("?target=_blank", "");
    window.open(frameSrc.value, "_blank");
  } else {
    // 提示已经打开外链
    proxy
      .$confirm(
        "当前为外链(" +
          frameSrc.value +
          "),如果页面加载失败,可能是外链本身错误！",
        proxy.$t("commons.tip"),

        {
          confirmButtonText: "打开外链",
          cancelButtonText: "关闭",
          type: "warning"
        }
      )
      .then(() => {
        window.open(frameSrc.value, "_blank");
      })
      .catch(() => {});
  }
}

watch(
  () => currentRoute.fullPath,
  path => {
    if (
      currentRoute.name === "Redirect" &&
      path.includes(props.frameInfo?.fullPath)
    ) {
      frameSrc.value = path; // redirect时，置换成任意值，待重定向后 重新赋值
      loading.value = true;
    }
    // 重新赋值
    if (props.frameInfo?.fullPath === path) {
      frameSrc.value = props.frameInfo?.frameSrc;
    }
  }
);

onMounted(() => {
  init();
});
</script>

<template>
  <div style="position: relative">
    <div style="position: absolute; z-index: 999; right: 8px; top: -2px">
      <el-tooltip
        effect="dark"
        content="提示:如果页面加载失败,可能是外链本身错误,可以用浏览器新窗口打开链接试试."
        placement="top"
      >
        <el-link type="primary" :href="frameSrc" target="_blank"
          >打开外链<el-icon><TopRight /></el-icon
        ></el-link>
      </el-tooltip>
    </div>
    <div
      v-loading="loading"
      class="frame"
      :element-loading-text="$t('commons.hsLoad')"
    >
      <iframe ref="frameRef" :src="frameSrc" class="frame-iframe" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.frame {
  position: absolute;
  inset: 0;

  .frame-iframe {
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    overflow: hidden;
    border: 0;
  }
}

.main-content {
  margin: 2px 0 0 !important;
}
#sub-frame-error-details {
  opacity: 1 !important;
}
</style>
