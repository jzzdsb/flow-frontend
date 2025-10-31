<script setup lang="ts">
/**
 * logo显示说明:
 * 平台账号登陆显示平台logo
 * 商城账号登陆显示商城logo 如果没有就显示平台logo
 * 店铺账号登陆显示店铺logo 如果没有就显示平台logo
 */

import { computed, getCurrentInstance, onMounted, ref, watch } from "vue";
import { getSwitchTenantId, setSwitchTenantId } from "@/utils/auth";
import { goFirstPage } from "@/router/utils";
import { useUserStoreHook } from "@/store/modules/user";
import { getObj } from "@/api/upms/tenant";
import { getObj as getShopInfo } from "@/api/mall/shopinfo";
import { useLayout } from "@/layout/hooks/useLayout";
const { proxy } = getCurrentInstance();
const props = defineProps({
  collapse: Boolean,
  title: String
});
const { layout } = useLayout();
const title = ref(props.title);
const userInfo = useUserStoreHook().userInfo;
const switchTenantList = computed(
  () => useUserStoreHook()?.switchTenantList
) as any;

const switchTenantIdValue = ref<string>(getSwitchTenantId());

// 获取切换的租户id
const storeSwitchTenantId = ref(getSwitchTenantId());
const switchTenantName = ref("");

const dialogVisible = ref(false);
const tenantInfo = ref({
  name: "",
  logo: ""
});
const shopInfo = ref<any>({
  name: "",
  logo: ""
});
// 显示信息
const showInfo = ref({
  name: "",
  logo: "",
  showSwitch: false
});

// (() => {
//   getTenantInfo();
//   getTenantList();
// })();
watch(
  () => useUserStoreHook()?.tenantInfo,
  () => {
    //监听租户到期信息是否被修动
    getTenantInfo();
    getTenantList();
  },
  { immediate: true }
);
watch(
  () => useUserStoreHook()?.switchTenantList,
  () => {
    getTenantList();
  }
);
function getTenantList() {
  //获取租户列表
  if (switchTenantList.value.length > 0) {
    const switchTenantItem = switchTenantList.value.find(
      item => item.id == storeSwitchTenantId.value
    ) as any;
    if (storeSwitchTenantId.value && switchTenantItem) {
      switchTenantName.value = switchTenantItem.name || title;
      switchTenantIdValue.value = storeSwitchTenantId.value;
      showInfo.value.name = switchTenantName.value;
      showInfo.value.showSwitch = true;
    } else {
      //没有切换租户或没有绑定该切换租户，则默认切换到第一个租户
      setSwitchTenantId(switchTenantList.value[0].id);
      switchTenantName.value = switchTenantList.value[0].name || title;
      switchTenantIdValue.value = switchTenantList.value[0].id;
      storeSwitchTenantId.value = switchTenantList.value[0].id;
      showInfo.value.name = switchTenantName.value;
      showInfo.value.showSwitch = true;
    }
  } else {
    showInfo.value.showSwitch = false;
    if (tenantInfo.value.name && !showInfo.value.name) {
      showInfo.value.name = tenantInfo.value.name;
    }
  }
}
// 用户的租户信息
// type账号类型: -1、系统管理员: 1、租户管理员: 2、店铺管理员:3、供应商账号
function getTenantInfo() {
  getObj(userInfo.tenantId).then(response => {
    tenantInfo.value = response.data;
    if (userInfo.type == "2") {
      // getShopInfo(userInfo.shopId).then(response => {
      //   shopInfo.value = response.data;
      //   showInfo.value.name = shopInfo.value.name;
      //   showInfo.value.logo = shopInfo.value.imgUrl;
      //   showInfo.value.showSwitch = false;
      // });
    } else {
      showInfo.value.logo = tenantInfo.value.logo;
      if (userInfo.type == "3") {
        showInfo.value.name = tenantInfo.value.name;
        showInfo.value.showSwitch = false;
      } else if (userInfo.type == "1") {
        showInfo.value.name = tenantInfo.value.name;
        showInfo.value.showSwitch = false;
      }
    }
  });
}
function onChangeTenant(tenantId) {
  if (tenantId) {
    if (tenantId == storeSwitchTenantId.value) {
      proxy.$message({
        showClose: true,
        message: proxy.$t("layout.alreadyInStore"),
        type: "info"
      });
      return;
    }
    proxy.$loading({
      lock: true,
      text: proxy.$t("layout.switching"),
      background: "rgba(0, 0, 0, 0.3)"
    });
    setSwitchTenantId(tenantId);
    goFirstPage();
    proxy.$message({
      showClose: true,
      message: proxy.$t("layout.switchSuccess"),
      type: "success"
    });
    // 保证数据切换成功，刷新一下页面
    setTimeout(() => {
      window.location.reload();
    }, 500);
  }
}
</script>

<template>
  <div
    v-if="layout == 'elegant'"
    class="sidebar-logo-container-elegant"
    :class="{ collapses: props.collapse }"
  >
    <transition name="sidebarLogoFade">
      <div v-if="layout == 'elegant'" class="flex content-center ml-[15px]">
        <div key="props.collapse" :title="title" class="sidebar-logo-link">
          <el-image
            v-if="showInfo.logo"
            fit="fill"
            style="width: 60px; height: 60px; border-radius: 6px"
            class="mr-[6px]"
            :src="showInfo.logo"
          />
        </div>
        <div class="ml-[5px] h-[60px] flex content-center">
          <div style="margin: auto">
            <div class="tenant-select-name-elegant truncate text-left">
              {{ showInfo.name }}
            </div>
            <div
              v-if="showInfo.showSwitch"
              class="text-left mt-[5px] flex items-center text-[14px]"
              @click.stop="dialogVisible = true"
            >
              {{ $t("layout.switchStore")
              }}<el-icon class="mt-[2px]">
                <CaretRight />
              </el-icon>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </div>
  <div
    v-else
    class="sidebar-logo-container dark:text-white"
    :class="{ collapses: props.collapse }"
  >
    <transition name="sidebarLogoFade">
      <div key="props.collapse" :title="title" class="sidebar-logo-link">
        <div class="flex content-center">
          <img class="mx-[6px]" :src="showInfo.logo" width="38" height="38" />
          <div :class="showInfo.showSwitch ? '' : 'flex items-center'">
            <div
              class="tenant-select-name truncate"
              :title="showInfo.name"
              :class="{ 'w-[220px]': !layout.includes('elegant') }"
            >
              <!-- {{ showInfo.name }} -->
              {{
                "贵州大数据集团数字化管控平台"
              }}
            </div>
            <div
              v-if="showInfo.showSwitch"
              class="text-left dark:text-white flex items-center text-[12px]"
              @click="dialogVisible = true"
            >
              <!-- {{ $t("layout.switchStore")}} -->
              <!-- <el-icon>
                <CaretRight />
              </el-icon> -->
            </div>
          </div>
        </div>
      </div>
    </transition>
  </div>

  <!-- 注释掉整个切换租户对话框
  <el-dialog
    v-model="dialogVisible"
    :title="$t('layout.switchStoreTenant')"
    width="360px"
    :append-to-body="true"
  >
    <div class="flex justify-center">
      <el-select
        v-model="switchTenantIdValue"
        class="w-full"
        :placeholder="$t('commons.select')"
        filterable
      >
        <el-option
          v-for="item in switchTenantList"
          :key="item.id"
          :label="item.name"
          :value="item.id"
          >{{ item.name }}</el-option
        >
      </el-select>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button
          type="success"
          icon="el-icon-check"
          @click="onChangeTenant(switchTenantIdValue)"
          >{{ $t("layout.switch") }}</el-button
        >
        <el-button icon="el-icon-close" @click="dialogVisible = false">{{
          $t("commons.cancel")
        }}</el-button>
      </div>
    </template>
  </el-dialog>
  -->
</template>

<style lang="scss" scoped>
.sidebar-logo-container-elegant {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  height: 100px;
  overflow: hidden;
  text-align: center;
  cursor: pointer;
  background-color: #e5e9ec;

  .sidebar-logo-link {
    //height: 100px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    //margin-top: 5px;

    .sidebar-title {
      display: block;
      margin-top: 10px;
      //width: 160px;
      overflow: hidden;
      font-family: Avenir, "Helvetica Neue", Arial, Helvetica, sans-serif;
      font-size: 20px;
      font-weight: 600;
      color: #1890ff;
      text-align: left;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }

  .collapses {
    .sidebar-logo {
      margin-right: 0;
    }
  }
}

.tenant-select-name-elegant {
  font-size: 18px;
  font-weight: bold;
  color: #000;
}

.sidebar-logo-container {
  position: relative;
  width: 100%;
  height: 48px;
  overflow: hidden;
  text-align: center;
  cursor: pointer;

  .sidebar-logo-link {
    height: 100%;
    margin-top: 5px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;

    .sidebar-title {
      display: block;
      width: 160px;
      margin-top: 10px;
      overflow: hidden;
      font-family: Avenir, "Helvetica Neue", Arial, Helvetica, sans-serif;
      font-size: 20px;
      font-weight: 600;
      color: #1890ff;
      text-align: left;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }

  .collapses {
    .sidebar-logo {
      margin-right: 0;
    }
  }
}

.tenant-select-name {
  /* 超出的文本隐藏 */
  display: -webkit-box;

  /* 溢出用省略号显示 */
  overflow: hidden;
  font-size: 14px;
  font-weight: bold;
  color: var(--el-color-primary);

  /* 允许单词内自动换行，如果一个单词很长的话 */
  text-overflow: ellipsis;
  word-break: break-all;

  /* 作为弹性伸缩盒子模型显示 */
  -webkit-line-clamp: 1;

  /* 显示的行 */
  // -webkit-box-orient: vertical;

  /* 设置伸缩盒子的子元素排列方式--从上到下垂直排列 */
}
</style>
