<!--
  - Copyright (C) 2024
  - All rights reserved, Designed By GcbdNovaX
  - 注意：
  - 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
  - 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
  - 一经发现盗用、分享等行为，将追究法律责任，后果自负
-->
<template>
  <div>
    <basic-container>
      <el-alert
        :title="$t('upms.tenant.applyTips')"
        type="error"
        :closable="false"
        center
      />
      <div class="p-2">
        <avue-crud
          v-model:page="page"
          :option="tableOption"
          :data="tableData"
          :permission="permissionList"
          :table-loading="tableLoading"
          @on-load="getPageF"
        >
          <template #name="{ row }">
            <div class="flex items-center">
              <el-avatar
                v-if="row.logo"
                shape="square"
                :size="26"
                :src="row.logo"
                class="mr-2"
              />
              <span>{{ row.name }}</span>
            </div>
          </template>
          <template #homeUrl="{ row }">
            <div>
              <span>{{ row.homeUrl || "-" }}</span>
            </div>
          </template>
          <!-- <template v-slot:menu="scope">
            <el-button
              link
              type="primary"
              icon="promotion"
              @click="handleShopapply(scope.row)"
              >{{ $t("upms.tenant.shopEntryApplication") }}
            </el-button>
          </template> -->
        </avue-crud>
      </div>
    </basic-container>
  </div>
</template>
<script lang="ts">
import { computed, reactive, toRefs } from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { getPageOutSide as getPage } from "@/api/upms/tenant";
import { tableOption3 } from "@/const/crud/upms/tenant";

export default {
  setup() {
    const data = reactive({
      tableOption: tableOption3,
      tableData: [],
      tableLoading: false,
      page: {
        total: 0,
        currentPage: 1,
        pageSize: 20,
        ascs: "",
        descs: "create_time"
      },
      paramsSearch: {},
      form: {
        logo: undefined
      }
    });

    // 表格按钮权限
    const permissionList = computed(() => {
      const permissions = usePermissionStoreHook()?.permissions;
      return {
        addBtn: permissions["sys:tenant:add"] ? true : false,
        delBtn: permissions["sys:tenant:del"] ? true : false,
        editBtn: permissions["sys:tenant:edit"] ? true : false,
        viewBtn: permissions["sys:tenant:get"] ? true : false
      };
    });

    function getPageF(page, params?: any) {
      data.tableLoading = true;
      getPage(
        Object.assign(
          {
            current: page.currentPage,
            size: page.pageSize,
            descs: data.page.descs,
            ascs: data.page.ascs,
            status: "0"
          },
          params,
          data.paramsSearch
        )
      )
        .then(response => {
          data.tableData = response.data.records;
          data.page.total = response.data.total;
          data.page.currentPage = page.currentPage;
          data.page.pageSize = page.pageSize;
          data.tableLoading = false;
        })
        .catch(() => {
          data.tableLoading = false;
        });
    }

    function handleShopapply(row) {
      window.open("#/mall/shop/shopapply/form?tenant_id=" + row.id, "_blank");
    }

    return { ...toRefs(data), permissionList, getPageF, handleShopapply };
  }
};
</script>
