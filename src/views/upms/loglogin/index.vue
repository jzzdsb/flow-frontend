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
        @row-update="handleUpdate"
        @row-save="handleSave"
        @row-del="handleDel"
        @sort-change="sortChange"
        @search-change="searchChange"
      />
    </basic-container>
  </div>
</template>
<script lang="ts">
import { getCurrentInstance, computed, reactive, toRefs } from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { getPage, addObj, putObj, delObj } from "@/api/upms/loglogin";
import { tableOption } from "@/const/crud/upms/loglogin";
import { validatenull } from "@/utils/validate";

export default {
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      form: {},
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
        addBtn: permissions["sys:loglogin:add"] ? true : false,
        delBtn: permissions["sys:loglogin:del"] ? true : false,
        editBtn: permissions["sys:loglogin:edit"] ? true : false,
        viewBtn: permissions["sys:loglogin:get"] ? true : false
      };
    });

    /**
     * 过滤空值
     * @param form
     */
    function filterForm(form) {
      const obj = {};
      Object.keys(form).forEach(ele => {
        if (!validatenull(form[ele])) {
          obj[ele] = form[ele];
        }
      });
      return obj;
    }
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
    function handleDel(row) {
      proxy
        .$confirm(proxy.$t("commons.confirmDelete"), proxy.$t("commons.tip"), {
          confirmButtonText: proxy.$t("commons.confirm"),
          cancelButtonText: proxy.$t("commons.cancel"),
          type: "warning"
        })
        .then(function () {
          return delObj(row.id);
        })
        .then(() => {
          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.delSuccess"),
            type: "success"
          });

          getPage(data.page);
        });
    }

    function handleUpdate(row, index, done, loading) {
      putObj(row)
        .then(() => {
          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.updateSuccess"),
            type: "success"
          });
          done();
          getPage(data.page);
        })
        .catch(() => {
          loading();
        });
    }

    function handleSave(row, done, loading) {
      addObj(row)
        .then(() => {
          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.addSuccess"),
            type: "success"
          });
          done();
          getPage(data.page);
        })
        .catch(() => {
          loading();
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
      handleDel,
      handleUpdate,
      handleSave,
      refreshChange
    };
  }
};
</script>
