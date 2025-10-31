<script setup lang="ts">
import { useGlobal } from "@pureadmin/utils";
import backTop from "@/assets/svg/back_top.svg?component";
import { h, computed, Transition, defineComponent } from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { useNav } from "@/layout/hooks/useNav";

const props = defineProps({
  fixedHeader: Boolean
});

const { $storage, $config } = useGlobal<GlobalPropertiesApi>();

const keepAlive = computed(() => {
  return $config?.KeepAlive;
});

const transitions = computed(() => {
  return route => {
    return route.meta.transition;
  };
});

const hideTabs = computed(() => {
  return $storage?.configure.hideTabs;
});

const layout = computed(() => {
  return $storage?.layout.layout === "vertical";
});

const { pureApp } = useNav();
const getSectionStyle = computed(() => {
  if (pureApp.layout == "elegant") {
    return [
      hideTabs.value && layout ? "padding-top: 102px;" : "",
      !hideTabs.value && layout ? "padding-top: 150px;" : "", // +52
      hideTabs.value && !layout.value ? "padding-top: 102px" : "",
      !hideTabs.value && !layout.value ? "padding-top: 168px;" : "",
      props.fixedHeader ? "" : "padding-top: 0;"
    ];
  } else {
    return [
      hideTabs.value && layout ? "padding-top: 50px;" : "",
      !hideTabs.value && layout ? "padding-top: 88px;" : "",
      hideTabs.value && !layout.value ? "padding-top: 50px" : "",
      !hideTabs.value && !layout.value ? "padding-top: 88px;" : "",
      props.fixedHeader ? "" : "padding-top: 0;"
    ];
  }
});
const transitionMain = defineComponent({
  props: {
    route: {
      type: undefined,
      required: true
    }
  },
  render() {
    return h(
      Transition,
      {
        name:
          transitions.value(this.route) &&
          this.route.meta.transition.enterTransition
            ? "pure-classes-transition"
            : (transitions.value(this.route) &&
                this.route.meta.transition.name) ||
              "fade-transform",
        enterActiveClass:
          transitions.value(this.route) &&
          `animate__animated ${this.route.meta.transition.enterTransition}`,
        leaveActiveClass:
          transitions.value(this.route) &&
          `animate__animated ${this.route.meta.transition.leaveTransition}`,
        mode: "out-in",
        appear: true
      },
      {
        default: () => [this.$slots.default()]
      }
    );
  }
});
</script>

<template>
  <section
    :class="[props.fixedHeader ? 'app-main' : 'app-main-nofixed-header']"
    :style="getSectionStyle"
  >
    <router-view>
      <template #default="{ Component, route }">
        <el-scrollbar v-if="props.fixedHeader">
          <el-backtop
            :title="$t('layout.backToTop')"
            target=".app-main .el-scrollbar__wrap"
          >
            <backTop />
          </el-backtop>
          <!-- 页面打开动画  transitionMain-->
          <transitionMain :route="route">
            <keep-alive
              v-if="keepAlive"
              :include="usePermissionStoreHook().cachePageList"
            >
              <component
                :is="Component"
                :key="route.fullPath"
                class="main-content"
              />
            </keep-alive>
            <component
              :is="Component"
              v-else
              :key="route.fullPath"
              class="main-content"
            />
          </transitionMain>
        </el-scrollbar>
        <div v-else>
          <!-- 页面打开动画 -->
          <transitionMain :route="route">
            <keep-alive
              v-if="keepAlive"
              :include="usePermissionStoreHook().cachePageList"
            >
              <component
                :is="Component"
                :key="route.fullPath"
                class="main-content"
              />
            </keep-alive>
            <component
              :is="Component"
              v-else
              :key="route.fullPath"
              class="main-content"
            />
          </transitionMain>
        </div>
      </template>
    </router-view>
  </section>
</template>

<style scoped>
.app-main {
  position: relative;
  width: calc(100%);
  height: calc(100vh);
  overflow-x: hidden;
}

.app-main-nofixed-header {
  position: relative;
  width: 100%;
  min-height: 100vh;
}

.main-content {
  height: 100%;
  background-color: #f5f7fb;
}
</style>
