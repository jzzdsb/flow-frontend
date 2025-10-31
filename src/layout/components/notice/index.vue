<!--
  - Copyright (C) 2024
  - All rights reserved, Designed By GcbdNovaX
  - 注意：
  - 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
  - 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
  - 一经发现盗用、分享等行为，将追究法律责任，后果自负
-->
<!--  公众号消息 -->
<template>
  <div>
    <div
      v-if="permissions['wxmp:wxmsg:get']"
      style="color: #1b2a47"
      class="search-container w-[40px] h-[48px] flex-c cursor-pointer navbar-bg-hover"
      @click="drawerShow = true"
    >
      <el-badge
        v-if="tableData"
        :hidden="tableData.length <= 0"
        :value="tableData.length"
        :max="99"
        ><span class="header-notice-icon">
          <IconifyIconOffline :icon="Bell" />
        </span>
      </el-badge>
    </div>
    <el-drawer
      v-model="drawerShow"
      :title="$t('layout.wxmp') + $t('layout.notice')"
      size="50%"
    >
      <avue-crud
        style="height: auto !important"
        :data="tableData"
        :option="option"
        :permission="permissionList"
        @refresh-change="refreshChange"
        @row-click="showMsg"
      >
        <template v-slot:appName="scope">
          <el-tag type="success" size="small">{{ scope.row.appName }}</el-tag>
        </template>
        <template v-slot:headimgUrl="scope">
          <el-badge :model-value="scope.row.countMsg" class="count-msg">
            <img class="head-img" :src="scope.row.headimgUrl" />
          </el-badge>
        </template>
        <template v-slot:repContent="scope">
          <div class="nick-name">{{ scope.row.nickName }}</div>
          <div
            v-if="
              scope.row.repType == 'event' && scope.row.repEvent == 'subscribe'
            "
          >
            <el-tag type="success" size="small">{{
              $t("layout.follow")
            }}</el-tag>
          </div>
          <div
            v-if="
              scope.row.repType == 'event' &&
              scope.row.repEvent == 'unsubscribe'
            "
          >
            <el-tag type="danger" size="small">{{
              $t("layout.unfollow")
            }}</el-tag>
          </div>
          <div
            v-if="scope.row.repType == 'event' && scope.row.repEvent == 'CLICK'"
          >
            <el-tag size="small">{{ $t("layout.clickMenu") }}</el-tag
            >：【{{ scope.row.repName }}】
          </div>
          <div
            v-if="scope.row.repType == 'event' && scope.row.repEvent == 'VIEW'"
          >
            <el-tag size="small">{{ $t("layout.clickMenuLink") }}</el-tag
            >：【{{ scope.row.repUrl }}】
          </div>
          <div v-if="scope.row.repType == 'text'">
            {{ scope.row.repContent }}
          </div>
          <div v-if="scope.row.repType == 'image'">
            <el-tag size="small">{{ $t("layout.g303p7") }}</el-tag>
          </div>
          <div v-if="scope.row.repType == 'voice'">
            <el-tag size="small">{{ $t("layout.voice") }}</el-tag>
          </div>
          <div v-if="scope.row.repType == 'video'">
            <el-tag size="small">{{ $t("layout.video") }}</el-tag>
          </div>
          <div v-if="scope.row.repType == 'shortvideo'">
            <el-tag size="small">{{ $t("layout.shortVideo") }}</el-tag>
          </div>
          <div v-if="scope.row.repType == 'location'">
            <el-tag size="small">{{ $t("layout.location") }}</el-tag
            >：
            <a
              :href="
                'https://map.qq.com/?type=marker&isopeninfowin=1&markertype=1&pointx=' +
                scope.row.repLocationY +
                '&pointy=' +
                scope.row.repLocationX +
                '&name=' +
                scope.row.repContent +
                '&ref=joolun'
              "
              target="_blank"
              >{{ scope.row.repContent }}</a
            >
          </div>
          <div v-if="scope.row.repType == 'link'">
            <el-tag size="small">{{ $t("layout.link") }}</el-tag
            >：<a :href="scope.row.repUrl" target="_blank">{{
              scope.row.repName
            }}</a>
          </div>
        </template>
      </avue-crud>
      <router-link
        v-if="permissions['wxmp:wxmsg:get']"
        :to="{ path: '/weixin/wxmp/wxmsg' }"
      >
        <el-button class="mt-4" type="primary" size="small"
          >{{ $t("layout.viewAll") }}<el-icon><TopRight /></el-icon
        ></el-button>
      </router-link>
    </el-drawer>
  </div>
</template>
<script lang="ts">
import { useI18n } from "@/locales/setupI18n";
const { $t } = useI18n();
import Bell from "@iconify-icons/ep/bell";
import { computed, reactive, toRefs } from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
export default {
  setup(props, context) {
    const data = reactive({
      drawerShow: false,
      dialogMsgVisible: false,
      appId: "",
      wxUserId: "",
      page: {
        total: 0,
        currentPage: 1,
        pageSize: 10,
        ascs: "",
        descs: ""
      },
      tableData: [],
      option: {
        size: "small",
        addBtn: false,
        page: false,
        menu: false,
        delBtn: false,
        editBtn: false,
        column: [
          {
            width: 100,
            label: $t("layout.wxmp"),
            prop: "appName",
            overHidden: false,
            slot: true
          },
          {
            width: 60,
            label: $t("layout.user"),
            prop: "headimgUrl",
            overHidden: false,
            fileType: "img",
            slot: true
          },
          {
            label: $t("layout.content"),
            prop: "repContent",
            overHidden: true,
            slot: true
          },
          {
            width: 100,
            label: $t("layout.time"),
            type: "date",
            prop: "createTime",
            format: "MM-DD HH:mm"
          }
        ]
      }
    });

    const permissions = usePermissionStoreHook()?.permissions;
    (() => {
      if (permissions["wxmp:wxmsg:index"]) {
        refreshChange();
      }
    })();

    const permissionList = computed(() => {
      return {
        addBtn: permissions["wxmp:wxmsg:add"] ? true : false,
        delBtn: permissions["wxmp:wxmsg:del"] ? true : false,
        editBtn: permissions["wxmp:wxmsg:edit"] ? true : false,
        viewBtn: permissions["wxmp:wxmsg:get"] ? true : false
      };
    });

    function showMsg(row) {
      data.appId = row.appId;
      data.wxUserId = row.wxUserId;
      data.dialogMsgVisible = true;
      data.tableData.splice(row.$index, 1);
    }

    function getPageF(page, params) {
      // getPage(
      //   Object.assign(
      //     {
      //       current: page.currentPage,
      //       size: page.pageSize,
      //       descs: page.descs,
      //       ascs: page.ascs,
      //       notInRepType: "event"
      //     },
      //     params
      //   )
      // ).then(response => {
      //   data.tableData = response.data.records;
      //   data.page.total = response.data.total;
      //   data.page.currentPage = page.currentPage;
      //   data.page.pageSize = page.pageSize;
      // });
    }

    function refreshChange() {
      data.page.descs = "create_time";
      getPageF(data.page, {
        type: "1",
        readFlag: "0"
      });
    }

    return {
      ...toRefs(data),
      Bell,
      permissions,
      permissionList,
      showMsg,
      getPageF,
      refreshChange
    };
  }
};
</script>
<style lang="scss" scoped>
.top-mag {
  &__menu {
    float: right;
  }
}

.head-img {
  width: 40px;
  height: 40px;
}

.count-msg {
  margin-top: 10px;
}

.nick-name {
  font-weight: bold;
  color: #000;
}
</style>
