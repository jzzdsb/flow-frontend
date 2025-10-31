<template>
  <div class="common-layout">
    <div class="top-view">
      <span class="top-text">监管业务全面在线、监管信息全面穿透</span>
      <el-image :src="AppTopImg" style="height: 150px; width: 300px" />
    </div>

    <div
      v-for="item in appTypes"
      :key="item.value"
      style="
        background-color: #fff;
        padding: 20px;
        border-radius: 10px;
        margin-bottom: 20px;
      "
    >
      <span class="title-text">{{ item.label }}</span>
      <el-row>
        <div
          v-for="item in appData.filter(
            app => app.enable == 1 && app.appType == item.value
          )"
          :key="item.id"
          class="app-view"
          :style="{
            opacity: item.monitorStatus == 1 ? 0.6 : 1
          }"
          @click="jumpTo(item)"
        >
          <div class="icon-view">
            <el-image class="icon-img" :src="item.icon" :error="IconImg" />
          </div>
          <span class="name-text">{{ item.name }}</span>
        </div>
      </el-row>
    </div>
    <el-dialog
      v-model="visible"
      style="border-radius: 10px"
      width="400px"
      align-center
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      class="notice-detail-dialog"
    >
      <template #header>
        <h2 class="dialog-header-cls">系统通知</h2>
      </template>
      <div class="dialog-content-cls">
        {{ appContent }}
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="visible = false"> 确认 </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>
<script lang="ts">
import { onMounted, reactive, ref } from "vue";
import TopImage01 from "@/assets/appcenter/top_image_01.png";
import TopImage02 from "@/assets/appcenter/top_image_02.png";
import TopImage03 from "@/assets/appcenter/top_image_03.png";
import IconImg from "@/assets/appcenter/icon_img.png";
import AppTopImg from "@/assets/appcenter/icon_app_top.png";
import { filterForm } from "@/utils/gcbd-util";
import {
  saveUserApp,
  getWorkbench,
  getContent
} from "@/api/passport/workbench";
import { useUserStoreHook } from "@/store/modules/user";
import { list } from "@/api/upms/role";

import {
  getPage,
  getAppTypes,
  type ObjVO,
  getJumpUrl
} from "@/api/passport/appinfomanage";
import { authorize, getClient } from "@/api/upms/client";
import { useRouter } from "vue-router";

export default {
  name: "workbench",
  setup() {
    const router = useRouter();
    const appTypes = ref([]);
    const appData = reactive([]);
    const appData1 = reactive([]);
    const appData2 = reactive([]);
    const visible = ref(false);
    const roleAll = ref(false);
    const appContent = ref("");
    const data = reactive({
      form: {} as ObjVO,
      tableData: [],
      page: {
        total: 0, // 总页数
        currentPage: 1, // 当前页数
        pageSize: 999, // 每页显示多少条
        ascs: "", //升序字段
        descs: "" //降序字段
      },
      paramsSearch: {} as ObjVO
    });
    /**
     * 分页加载数据
     */
    function getPageF(page, params?: any) {
      getPage(
        filterForm({
          current: page.currentPage,
          size: page.pageSize,
          descs: data.page.descs,
          ascs: data.page.ascs,
          ...params,
          ...data.paramsSearch
        })
      )
        .then(response => {
          data.tableData = response.data.records;
          data.tableData.sort(sortFunction);
          data.tableData.forEach(record => {
            appData.push(record);
            console.log(record, "record");
            if (record.appType == 1 && record.enable == 1) {
              appData1.push(record);
            } else if (record.appType == 2 && record.enable == 1) {
              appData2.push(record);
            }
          });
          data.page.total = response.data.total;
          data.page.currentPage = page.currentPage;
          data.page.pageSize = page.pageSize;
        })
        .catch(() => {});
    }
    /**
     * 搜索
     */
    function getData() {
      data.page.currentPage = 1;
      getPageF(data.page);
    }
    const sortFunction = (a, b) => {
      const sortA = a.sort === null ? Infinity : a.sort;
      const sortB = b.sort === null ? Infinity : b.sort;
      return sortB - sortA;
    };

    const jumpTo = item => {
      if (item.monitorStatus == 1 && roleAll.value == false) {
        visible.value = true;
        return;
      }
      saveUserApp({ applicationId: item.id }).then();
      // 如果是底座内部项目，则检测跳转路由
      if (item.url.includes("path:")) {
        const url = item.url.split("path:")[1];
        if (url.split("/") && url.split("/").length > 0) {
          const sysPreSessionKey = url.split("/")[1];
          localStorage.setItem(`${sysPreSessionKey}OpenSysName`, item.name);
        }
        const resolvedUrl = router.resolve(url); // 解析路由
        window.open(resolvedUrl.href, "_blank"); // 在新窗口打开完整URL
        //router.push(url);
        return;
      }

      getClient(item.code).then(response => {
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
          window.open(item.url, "_blank");
        }
      });
    };

    onMounted(() => {
      getContent().then(res => {
        appContent.value = res.data[0]?.label || "系统正在维护中";
      });
      getData();
      getAppTypes().then(res => {
        res.data.map(item => {
          appTypes.value.push(item);
        });
      });
      list().then(res => {
        const userRoleIds = useUserStoreHook().roles; // 用户的角色ID数组
        const allRoles = res.data; // 所有角色列表
        const userRoles = allRoles.filter(role =>
          userRoleIds.includes(role.id)
        );
        getWorkbench().then(res => {
          let list = res.data;
          const hasGzAdminRole = userRoles.some(userRole =>
            list.some(item => userRole.roleCode === item.value)
          );
          roleAll.value = hasGzAdminRole;
        });
      });
    });
    return {
      appTypes,
      appData,
      appData1,
      appData2,
      getData,
      jumpTo,
      TopImage01,
      TopImage02,
      TopImage03,
      IconImg,
      AppTopImg,
      router,
      visible,
      appContent
    };
  }
};
</script>

<style lang="scss" scoped>
.common-layout {
  width: 100%;
  height: 100%;
  padding-left: 80px;
  padding-right: 80px;
  padding-top: 40px;
  padding-bottom: 20px;
  // background-image: url("@/assets/appcenter/bg_workbench.png");
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  overflow-y: scroll;
}

.top-view {
  width: 100%;
  height: 150px;
  background-image: url("@/assets/appcenter/img_app_top.png");
  background-size: cover;
  border-radius: 8px;
  margin-bottom: 20px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  .top-text {
    margin-left: 40px;
    font-size: 40px;
    color: #fff;
  }
}

.top-image {
  width: 25vw;
  height: 8.25vw;
  border-radius: 10px;
}

.title-text {
  font-size: 16px;
  color: #303133;
  font-weight: bold;
}

.app-view {
  width: 220px;
  border-radius: 8px;
  margin-right: 20px;
  margin-top: 10px;
  margin-bottom: 10px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  background-color: #f1f4ff;
  padding: 20px;

  .icon-view {
    display: flex;
    align-items: center;
    justify-content: center;

    .icon-img {
      border-radius: 50%;
      width: 50px;
      height: 50px;
      border: 1px solid #fff; /* 边框样式 */
      box-shadow: 1px 1px 3px rgba(0, 0, 0, 0.2); /* 边框阴影效果 */
    }
  }

  .name-text {
    font-size: 16px;
    font-weight: bold;
    margin-top: 10px;
    color: #303133;
  }
}

.el-row {
  margin-bottom: 20px;
  width: 100%;
}

.el-row:last-child {
  margin-bottom: 0;
}

.el-col {
  border-radius: 4px;
}
.dialog-content-cls {
  font-size: 16px;
  font-weight: 600;
}
</style>
