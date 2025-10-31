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
      <avue-crud
        ref="crud"
        v-model:page="page"
        :data="tableData"
        :permission="permissionList"
        :table-loading="tableLoading"
        :option="tableOption"
        v-model="form"
        @on-load="getPageF"
        @refresh-change="refreshChange"
        @sort-change="sortChange"
        @search-change="searchChange"
      />
    </basic-container>
  </div>
</template>
<script lang="ts">
import { computed, reactive, toRefs } from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { getPage } from "@/api/upms/configeditor";
import { tableOption } from "@/const/crud/upms/configeditor";
import { filterForm } from "@/utils/gcbd-util";

export default {
  setup() {
    const data = reactive({
      form: {},
      tableData: [],
      page: {
        total: 0,
        currentPage: 1,
        pageSize: 20,
        ascs: "",
        descs: ""
      },
      paramsSearch: {},
      tableLoading: false,
      tableOption: tableOption
    });

    const permissionList = computed(() => {
      const permissions = usePermissionStoreHook()?.permissions;
      return {
        addBtn: permissions["sys:configeditor:add"] ? true : false,
        delBtn: permissions["sys:configeditor:del"] ? true : false,
        editBtn: permissions["sys:configeditor:edit"] ? true : false,
        viewBtn: permissions["sys:configeditor:get"] ? true : false
      };
    });

    function searchChange(params, done) {
      params = filterForm(params);
      data.paramsSearch = params;
      data.page.currentPage = 1;
      getPageF(data.page, params);
      done();
    }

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

    function refreshChange() {
      getPageF(data.page);
    }

    return {
      ...toRefs(data),
      permissionList,
      searchChange,
      sortChange,
      getPageF,
      refreshChange
    };
  }
};
</script>
