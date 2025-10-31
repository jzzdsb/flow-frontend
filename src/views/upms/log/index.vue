<!--
  - Copyright (C) 2024
  - All rights reserved, Designed By GcbdNovaX
  - 注意：
  - 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
  - 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
  - 一经发现盗用、分享等行为，将追究法律责任，后果自负
-->
<template>
  <div class="log">
    <basic-container>
      <avue-crud
        ref="crud"
        v-model:page="page"
        :data="tableData"
        :table-loading="tableLoading"
        :option="tableOption"
        :permission="permissionList"
        @on-load="getPageF"
        @search-change="searchChange"
        @refresh-change="refreshChange"
        @sort-change="sortChange"
        @row-del="handleDel"
        @row-save="handleDel"
      />
    </basic-container>
  </div>
</template>
<script lang="ts">
import { getCurrentInstance, computed, reactive, toRefs } from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { filterForm } from "@/utils/gcbd-util";
import { delObj, getPage } from "@/api/upms/log";
import { tableOption } from "@/const/crud/upms/log";

export default {
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      tableData: [],
      page: {
        total: 0,
        currentPage: 1,
        pageSize: 20,
        ascs: "",
        descs: "create_time"
      },
      paramsSearch: {},
      tableLoading: false,
      tableOption: tableOption
    });

    const permissionList = computed(() => {
      const permissions = usePermissionStoreHook()?.permissions;
      return {
        delBtn: permissions["sys:log:del"] ? true : false
      };
    });

    function sortChange(val) {
      const prop = val.prop
        ? val.prop.replace(/([A-Z])/g, "_$1").toLowerCase()
        : "";

      if (val.order == "ascending") {
        data.page.descs = "";
        data.page.ascs = prop;
      } else if (val.order == "descending") {
        data.page.ascs = "";
        data.page.descs = prop;
      } else {
        data.page.ascs = "";
        data.page.descs = "";
      }

      getPageF(data.page);
    }

    function getPageF(page, params?: any) {
      data.tableLoading = true;
      getPage(
        Object.assign(
          {
            current: data.page.currentPage,
            size: data.page.pageSize,
            descs: data.page.descs,
            ascs: data.page.ascs
          },
          params
        )
      ).then(response => {
        data.tableData = response.data.records;
        data.page.total = response.data.total;
        data.page.currentPage = page.currentPage;
        data.page.pageSize = page.pageSize;
        data.tableLoading = false;
      });
    }

    function handleDel(row) {
      proxy
        .$confirm(
          proxy.$t("upms.dict.confirmDeletion"),
          proxy.$t("upms.dict.warning"),
          {
            confirmButtonText: proxy.$t("commons.confirm"),
            cancelButtonText: proxy.$t("commons.cancel"),
            type: "warning"
          }
        )
        .then(function () {
          return delObj(row.id);
        })
        .then(() => {
          getPageF(data.page);

          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.delSuccess"),
            type: "success"
          });
        });
    }
    function searchChange(params, done) {
      params = filterForm(params);
      data.paramsSearch = params;
      data.page.currentPage = 1;
      getPageF(data.page, params);
      done();
    }
    function refreshChange() {
      getPageF(data.page);
    }

    return {
      ...toRefs(data),
      permissionList,
      sortChange,
      getPageF,
      handleDel,
      searchChange,
      refreshChange
    };
  }
};
</script>
