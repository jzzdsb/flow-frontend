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
        v-model="form"
        v-model:page="page"
        :data="tableData"
        :permission="permissionList"
        :table-loading="tableLoading"
        :option="tableOption"
        @on-load="getPageF"
        @refresh-change="refreshChange"
        @row-update="handleUpdate"
        @row-save="handleSave"
        @row-del="handleDel"
        @sort-change="sortChange"
        @search-change="searchChange"
      >
        <template v-slot:menu="scope">
          <el-button
            v-if="permissions['upms:tenantpackagemenu:get']"
            type="primary"
            link
            @click="handlePermission(scope.row)"
            >{{ $t("upms.tenantpackage.packageMenuPermissions") }}</el-button
          >
          <el-button
            v-if="permissions['upms:tenantpackagecost:index']"
            type="primary"
            link
            @click="handleCost(scope.row)"
            >{{ $t("upms.tenantpackage.packageFeeConfiguration") }}</el-button
          >
        </template>
      </avue-crud>
      <el-dialog
        v-model="dialogPermissionVisible"
        :title="$t('upms.tenantpackage.roleSet')"
      >
        <el-tree
          v-if="dialogPermissionVisible"
          class="filter-tree"
          :data="treeData"
          :default-checked-keys="checkedKeys"
          :check-strictly="false"
          node-key="id"
          highlight-current
          ref="menuTree"
          :props="defaultProps"
          show-checkbox
          :filter-node-method="filterNode"
          default-expand-all
        />
        <template v-slot:footer>
          <div class="dialog-footer">
            <el-button
              v-loading="dialogLoading"
              type="primary"
              @click="updatePermession(id)"
              >{{ $t("upms.tenantpackage.updateTime") }}</el-button
            >
          </div>
        </template>
      </el-dialog>
      <el-dialog
        v-model="dialogCostVisible"
        :title="$t('upms.tenantpackage.packageFee')"
      >
        <tenantPackageCost :packageId="id" />
      </el-dialog>
    </basic-container>
  </div>
</template>
<script lang="ts">
import { computed, getCurrentInstance, reactive, ref, toRefs } from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { filterForm } from "@/utils/gcbd-util";
import { getPage, addObj, putObj, delObj } from "@/api/upms/tenantpackage";
import {
  getObj as getTenantPackageMenu,
  putObj as putTenantPackageMenu
} from "@/api/upms/tenantpackagemenu";
import { tableOption } from "@/const/crud/upms/tenantpackage";
import { fetchAllMenuTree } from "@/api/upms/menu";
import tenantPackageCost from "@/views/upms/tenantpackagecost/index.vue";

export default {
  name: "tenantpackage",
  components: {
    tenantPackageCost
  },
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      form: {},
      tableData: [],
      page: {
        total: 0, // 总页数
        currentPage: 1, // 当前页数
        pageSize: 20, // 每页显示多少条
        ascs: "", //升序字段
        descs: "" //降序字段
      },
      paramsSearch: {},
      tableLoading: false,
      tableOption: tableOption,
      checkedKeys: [],
      dialogPermissionVisible: false,
      treeData: [],
      menuIds: [],
      id: undefined,
      defaultProps: {
        label: "name",
        value: "id"
      },
      dialogLoading: false,
      dialogCostVisible: false
    });
    const menuTree = ref(null);
    // 获取权限
    const permissions = usePermissionStoreHook().permissions;
    const permissionList = computed(() => {
      return {
        addBtn: permissions["upms:tenantpackage:add"] ? true : false,
        delBtn: permissions["upms:tenantpackage:del"] ? true : false,
        editBtn: permissions["upms:tenantpackage:edit"] ? true : false,
        viewBtn: permissions["upms:tenantpackage:get"] ? true : false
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
          getPageF(data.page);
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
          getPageF(data.page);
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
          getPageF(data.page);
        })
        .catch(() => {
          loading();
        });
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

    function refreshChange() {
      getPageF(data.page);
    }

    function updatePermession(id) {
      data.dialogLoading = true;
      data.menuIds = [];
      data.menuIds = menuTree.value
        .getCheckedKeys()
        .concat(menuTree.value.getHalfCheckedKeys());
      putTenantPackageMenu({
        packageId: id,
        menuIds: data.menuIds
      })
        .then(() => {
          data.dialogLoading = false;
          data.dialogPermissionVisible = false;
          proxy.$notify({
            title: proxy.$t("commons.success"),
            message: proxy.$t("commons.updateSuccess"),
            type: "success",
            duration: 2000
          });
        })
        .catch(() => {
          data.dialogLoading = false;
        });
    }
    function handlePermission(row) {
      data.tableLoading = true;
      getTenantPackageMenu(row.id)
        .then(response => {
          data.checkedKeys = response.data.menuIds;
          return fetchAllMenuTree();
        })
        .then(response => {
          data.id = row.id;
          data.treeData = response.data;
          data.checkedKeys = resolveAllEunuchNodeId(
            data.treeData,
            data.checkedKeys,
            []
          );
          data.dialogPermissionVisible = true;
          data.tableLoading = false;
        })
        .catch(() => {
          data.tableLoading = false;
        });
    }
    function resolveAllEunuchNodeId(json, idArr, temp) {
      for (let i = 0; i < json.length; i++) {
        const item = json[i];

        if (item.children && item.children.length !== 0) {
          resolveAllEunuchNodeId(item.children, idArr, temp);
        } else {
          temp.push(idArr.filter(id => id === item.id));
        }
      }

      return temp;
    }
    function filterNode(value, data) {
      if (!value) return true;
      return data.label.indexOf(value) !== -1;
    }
    function handleCost(row) {
      data.id = row.id;
      data.dialogCostVisible = true;
    }
    return {
      ...toRefs(data),
      permissions,
      permissionList,
      getPageF,
      handleDel,
      handleUpdate,
      handleSave,
      searchChange,
      sortChange,
      refreshChange,
      handlePermission,
      resolveAllEunuchNodeId,
      filterNode,
      updatePermession,
      menuTree,
      handleCost
    };
  }
};
</script>
