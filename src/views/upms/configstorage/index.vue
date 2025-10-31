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
        v-model="form"
        :data="tableData"
        :permission="permissionList"
        :table-loading="tableLoading"
        :option="tableOption"
        @on-load="getPageF"
        @refresh-change="refreshChange"
        @sort-change="sortChange"
        @search-change="searchChange"
        @row-update="handleUpdate"
        @row-save="handleSave"
        @row-del="handleDel"
      />
    </basic-container>
  </div>
</template>
<script lang="ts">
import { computed, reactive, toRefs, getCurrentInstance } from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import {
  getPage,
  getObj,
  putObj,
  delObj,
  addObj,
  type ObjVO
} from "@/api/upms/configstorage";
import { tableOption } from "@/const/crud/upms/configstorage";
import { filterForm } from "@/utils/gcbd-util";
export default {
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      form: {} as ObjVO,
      tableData: [],
      page: {
        total: 0,
        currentPage: 1,
        pageSize: 20,
        ascs: "",
        descs: ""
      },
      paramsSearch: {} as ObjVO,
      tableLoading: false,
      tableOption: tableOption
    });

    // 优化代码
    const permissionList = computed(() => {
      const permissions = usePermissionStoreHook()?.permissions;
      return {
        addBtn: permissions["sys:configstorage:add"] ? true : false,
        delBtn: permissions["sys:configstorage:del"] ? true : false,
        editBtn: permissions["sys:configstorage:edit"] ? true : false,
        viewBtn: permissions["sys:configstorage:get"] ? true : false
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

    /**
     * 删除
     * @param row
     */
    function handleDel(row: ObjVO) {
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
          getPageF(data.page);
        });
    }

    /**
     * 修改
     * @param row
     */
    function handleUpdate(row: ObjVO, index, done, loading) {
      putObj(row)
        .then(() => {
          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.updateSuccess"),
            type: "success"
          });
          done();
          getPageF(data.page);
        })
        .catch(() => {
          loading();
        });
    }

    /**
     * 保存
     */
    function handleSave(row: ObjVO, done, loading) {
      addObj(row)
        .then(() => {
          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.addSuccess"),
            type: "success"
          });
          done();
          getPageF(data.page);
        })
        .catch(() => {
          loading();
        });
    }

    return {
      ...toRefs(data),
      permissionList,
      searchChange,
      sortChange,
      getPageF,
      refreshChange,
      handleSave,
      handleUpdate,
      handleDel
    };
  }
};
</script>
