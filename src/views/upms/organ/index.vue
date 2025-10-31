<!--
  - Copyright (C) 2024
  - All rights reserved, Designed By GcbdNovaX
  - 注意：
  - 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
  - 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
  - 一经发现盗用、分享等行为，将追究法律责任，后果自负
-->
<template>
  <div class="app-container calendar-list-container">
    <basic-container>
      <avue-crud
        ref="crud"
        @on-load="getPageF"
        :option="tableOption"
        :data="tableData"
        :permission="permissionList"
        :table-loading="tableLoading"
        :before-open="beforeOpen"
        v-model="form"
        @refresh-change="refreshChange"
        @row-update="handleUpdate"
        @row-save="handleSave"
        @row-del="handleDel"
      />
    </basic-container>
  </div>
</template>
<script lang="ts">
import { getCurrentInstance, computed, reactive, toRefs, ref } from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { addObj, delObj, fetchTree, putObj } from "@/api/upms/organ";
import { tableOption } from "@/const/crud/upms/organ";

export default {
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      form: {},
      tableOption: tableOption,
      tableData: [],
      tableLoading: false,
      page: {
        total: 0,
        currentPage: 1,
        pageSize: 20,
        ascs: "",
        descs: ""
      }
    });
    const crud = ref(null);
    const permissions = usePermissionStoreHook()?.permissions;
    const permissionList = computed(() => {
      return {
        addBtn: permissions["sys:organ:add"] ? true : false,
        delBtn: permissions["sys:organ:del"] ? true : false,
        editBtn: permissions["sys:organ:edit"] ? true : false,
        viewBtn: permissions["sys:organ:get"] ? true : false
      };
    });

    function getPageF() {
      data.tableLoading = true;
      fetchTree()
        .then(response => {
          data.tableData = response.data;
          crud.value.DIC.parentId = data.tableData;
          if (data.tableData.length <= 0) {
            crud.value.DIC.parentId = data.tableData.concat([
              { id: "0", name: proxy.$t("upms.menu.topLevel") }
            ]);
          }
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

          getPageF();
        });
    }

    function refreshChange() {
      getPageF();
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
          getPageF();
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
          getPageF();
        })
        .catch(() => {
          loading();
        });
    }

    function beforeOpen(done, type) {
      window.openType = type;
      done();
    }

    return {
      ...toRefs(data),
      permissions,
      permissionList,
      getPageF,
      handleDel,
      handleUpdate,
      handleSave,
      refreshChange,
      beforeOpen,
      crud
    };
  }
};
</script>
