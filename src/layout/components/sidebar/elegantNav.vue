<script setup lang="ts">
import Logo from "./logo.vue";
import extraIcon from "./extraIcon.vue";
import Search from "../search/index.vue";
import Notice from "../notice/index.vue";
import Lang from "../lang/index.vue";
import TopUser from "../user/index.vue";
import FullScreen from "../sidebar/fullScreen.vue";
// import Logs from "../logs/index.vue";
import { useNav } from "@/layout/hooks/useNav";
import { ref, toRaw, watch, onMounted, nextTick } from "vue";
import { useRenderIcon } from "@/components/re-icon/src/hooks";
import { getParentPaths, findRouteByPath } from "@/router/utils";
import { useTranslationLang } from "../../hooks/useTranslationLang";
import { usePermissionStoreHook } from "@/store/modules/permission";
import Setting from "@iconify-icons/ri/settings-3-line";
import { isAllEmpty } from "@pureadmin/utils";
const { pureApp } = useNav();

const menuRef = ref();
const defaultActive = ref();

const { route, locale, translationCh, translationEn } =
  useTranslationLang(menuRef);
const {
  device,
  routers,
  logout,
  onPanel,
  menuSelect,
  resolvePath,
  username,
  getDivStyle,
  avatarsStyle,
  getDropdownItemStyle,
  getDropdownItemClass
} = useNav();

function getDefaultActive(routePath) {
  const wholeMenus = usePermissionStoreHook().wholeMenus;
  /** 当前路由的父级路径 */
  const parentRoutes = getParentPaths(routePath, wholeMenus)[0];
  defaultActive.value = !isAllEmpty(route.meta?.activePath)
    ? route.meta.activePath
    : findRouteByPath(parentRoutes, wholeMenus)?.children[0]?.path;
}

onMounted(() => {
  getDefaultActive(route.path);
});

nextTick(() => {
  menuRef.value?.handleResize();
});

watch(
  () => [route.path, usePermissionStoreHook().wholeMenus],
  () => {
    getDefaultActive(route.path);
  }
);
</script>

<template>
  <div v-if="device !== 'mobile'" class="horizontal-header">
    <div class="horizontal-header-left">
      <Logo />
    </div>
    <div class="horizontal-header-menu-elegant">
      <el-menu
        router
        ref="menuRef"
        mode="horizontal"
        popper-class="pure-scrollbar"
        class="horizontal-header-menu"
        :default-active="defaultActive"
      >
        <el-menu-item
          v-for="route in usePermissionStoreHook().wholeMenus"
          :key="route.path"
          :index="resolvePath(route) || route.redirect"
        >
          <template #title>
            <div>
              <div
                v-if="route.meta && toRaw(route.meta.icon)"
                :class="[
                  'sub-menu-icon',
                  route.meta?.icon.includes('_') ? '' : route.meta.icon
                ]"
              >
                <component
                  style="
                    width: 30px !important;
                    height: 30px !important;
                    margin-top: 8px;
                  "
                  :is="useRenderIcon(route.meta && toRaw(route.meta.icon))"
                />
              </div>
              <div :style="getDivStyle">
                <span class="select-none">
                  {{ route.meta ? $t(route.meta.title) : route.name }}
                </span>
                <extraIcon :extraIcon="route.meta.extraIcon" />
              </div>
            </div>
          </template>
        </el-menu-item>
      </el-menu>
    </div>
    <div class="horizontal-header-right">
      <!-- 菜单搜索 -->
      <Search />
      <!-- 国际化 -->
      <Lang />
      <!-- 全屏 -->
      <FullScreen id="full-screen" />
      <!-- 通知 -->
      <Notice />
      <!-- 日志 -->
      <!-- <Logs /> -->
      <!-- 退出登录 -->
      <TopUser />
      <span
        style="color: #1b2a47"
        class="set-icon navbar-bg-hover"
        :title="$t('buttons.pureOpenSystemSet')"
        @click="onPanel"
      >
        <IconifyIconOffline :icon="Setting" />
      </span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
:deep(.el-loading-mask) {
  opacity: 0.45;
}

.translation {
  :deep(.el-dropdown-menu__item) {
    padding: 5px 40px;
  }

  .check-zh {
    position: absolute;
    left: 20px;
  }

  .check-en {
    position: absolute;
    left: 20px;
  }
}

.logout {
  max-width: 120px;

  :deep(.el-dropdown-menu__item) {
    display: inline-flex;
    flex-wrap: wrap;
    min-width: 100%;
  }
}

.select-none {
  margin-top: 10px;
  line-height: 26px;
}
</style>
