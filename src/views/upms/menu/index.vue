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
        v-model="form"
        :option="tableOption"
        :data="tableData"
        :permission="permissionList"
        :table-loading="tableLoading"
        @on-load="getPageF"
        @refresh-change="refreshChange"
        @row-update="handleUpdate"
        @row-save="handleSave"
        @row-del="handleDel"
      >
        <template v-slot:type="scope">
          <el-tag
            size="small"
            effect="light"
            :type="
              scope.row.type == '0'
                ? 'primary'
                : scope.row.type == '1'
                  ? 'danger'
                  : 'warning'
            "
            >{{ scope.row.$type }}</el-tag
          >
        </template>
        <template #icon="scope">
          <div class="jl-center">
            <FontIcon
              v-if="scope.row.icon?.indexOf('_') != -1"
              :icon="scope.row.icon"
            />
            <IconifyIconOnline v-else :icon="scope.row.icon" />
          </div>
        </template>
        <template #icon-form="scope">
          <div>
            <icon-select v-model="form.icon" :disabled="scope.disabled" />
          </div>
        </template>
        <template v-slot:menu="scope">
          <el-button
            v-if="permissions['sys:menu:add']"
            link
            type="primary"
            plain
            @click="addChildrenMenu(scope.row)"
            >{{ $t("upms.menu.addSubMenu") }}</el-button
          >
        </template>
      </avue-crud>
    </basic-container>
  </div>
</template>
<script lang="ts">
import { getCurrentInstance, computed, reactive, toRefs, ref } from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { addObj, delObj, fetchAllMenuTree, putObj } from "@/api/upms/menu";
import { tableOption } from "@/const/crud/upms/menu";
import IconSelect from "@/components/re-icon/src/IconSelect.vue";
export default {
  components: { IconSelect },
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      form: {
        parentId: "",
        icon: ""
      },
      tableOption: tableOption,
      tableData: [],
      tableLoading: false,
      page: {
        total: 0,
        currentPage: 1,
        pageSize: 20,
        ascs: "",
        descs: "create_time"
      }
    });
    const crud = ref(null);

    const permissions = computed(() => {
      return usePermissionStoreHook()?.permissions;
    });
    const permissionList = computed(() => {
      return {
        addBtn: permissions.value["sys:menu:add"] ? true : false,
        delBtn: permissions.value["sys:menu:del"] ? true : false,
        editBtn: permissions.value["sys:menu:edit"] ? true : false,
        viewBtn: permissions.value["sys:menu:get"] ? true : false
      };
    });

    function getPageF() {
      data.tableLoading = true;
      fetchAllMenuTree()
        .then(response => {
          data.tableData = response.data;
          const children = data.tableData;
          const parentIdDIC = [
            {
              id: "0",
              name: proxy.$t("upms.menu.topLevel"),
              parentId: "0",
              children: children
            }
          ];
          crud.value.DIC.parentId = parentIdDIC;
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
    function handleUpdate(row, index, done, loading) {
      const { appMenuWhiteList } = row || [];
      if (appMenuWhiteList && appMenuWhiteList.length === 0) {
        row.appMenuWhiteList = "";
      }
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
      const { appMenuWhiteList } = row || [];
      if (appMenuWhiteList && appMenuWhiteList.length === 0) {
        row.appMenuWhiteList = "";
      }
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
    function refreshChange() {
      getPageF();
    }

    function addChildrenMenu(row) {
      data.form.parentId = row.id;
      crud.value.rowAdd();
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
      addChildrenMenu,
      crud
    };
  }
};
</script>
