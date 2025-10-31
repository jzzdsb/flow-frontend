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
    <!-- 系统管理 - 角色管理 -->
    <!-- <div class="px-2">
      <el-text class="mx-1">
        <el-icon class="mr-1"><Warning /></el-icon>
        {{ $t("wxmp.wxmassmsg.roleCoding") }}
      </el-text>
      <br />
      <div class="pl-[16px]">
        <el-text>
          {{ $t("wxmp.wxmassmsg.roleCoding2") }}
        </el-text>
      </div>
    </div> -->
    <basic-container>
      <avue-crud
        ref="crud"
        v-model:page="page"
        v-model="form"
        :option="tableOption"
        :data="list"
        :table-loading="listLoading"
        :before-open="beforeOpen"
        :permission="permissionList"
        @on-load="getPageF"
        @sort-change="sortChange"
        @search-change="searchChange"
        @refresh-change="refreshChange"
        @row-update="handleUpdate"
        @row-save="handleSave"
        @row-del="handleDel"
      >
        <template #roleCode-form>
          <el-autocomplete
            v-model="form.roleCode"
            :fetch-suggestions="querySearchRoleCode"
            clearable
            :placeholder="
              $t('commons.inputPlease') + ' ' + $t('upms.role.roleCode')
            "
            @select="handleSelectRoleCode"
          >
            <template #default="{ item }">
              <div class="my-[5px]">
                <div class="leading-[20px]">{{ item.value }}</div>
                <div class="jl-text-tips">{{ item.label }}</div>
              </div>
            </template>
          </el-autocomplete>
        </template>
        <template v-slot:dsScope-form>
          <div v-if="form.dsType == '1'">
            <el-tree
              ref="scopeTree"
              class="filter-tree"
              :data="dsScopeData"
              :check-strictly="true"
              node-key="id"
              highlight-current
              :props="defaultProps"
              :default-checked-keys="checkedDsScope"
              show-checkbox
            />
          </div>
          <div v-else class="jl-text-tips">
            {{ $t("upms.role.diyRoleTip") }}
          </div>
        </template>

        <template v-slot:menu="scope">
          <!-- 如果是租户角色ROLE_ADMIN,那么只能是系统管理员才能操作 -->
          <el-button
            v-if="
              (scope.row.roleCode == 'ROLE_ADMIN' && userInfo.type == '-1') ||
              (scope.row.roleCode != 'ROLE_ADMIN' &&
                permissions['sys:role:edit'])
            "
            type="primary"
            icon="Edit"
            link
            @click="$refs.crud.rowEdit(scope.row, scope.index)"
            >{{ $t("commons.edit") }}</el-button
          >
          <el-button
            v-if="
              (scope.row.roleCode == 'ROLE_ADMIN' && userInfo.type == '-1') ||
              (scope.row.roleCode != 'ROLE_ADMIN' &&
                permissions['sys:role:del'])
            "
            type="primary"
            icon="Delete"
            link
            @click="$refs.crud.rowDel(scope.row, scope.index)"
            >{{ $t("commons.delete") }}</el-button
          >
          <el-button
            v-if="
              (scope.row.roleCode == 'ROLE_ADMIN' && userInfo.type == '-1') ||
              (scope.row.roleCode != 'ROLE_ADMIN' &&
                permissions['sys:role:perm'])
            "
            link
            type="primary"
            icon="User"
            @click="handlePermission(scope.row)"
            >{{ $t("upms.role.permission") }}</el-button
          >
        </template>
      </avue-crud>
    </basic-container>
    <el-dialog
      v-model="dialogPermissionVisible"
      :title="$t('upms.role.assignPermission')"
    >
      <el-scrollbar height="600px">
        <el-tree
          ref="menuTree"
          class="filter-tree"
          :data="treeData"
          :default-checked-keys="checkedKeysData"
          :check-strictly="false"
          node-key="id"
          highlight-current
          :props="defaultProps"
          show-checkbox
          :filter-node-method="filterNode"
          default-expand-all
        />
      </el-scrollbar>

      <template v-slot:footer>
        <div class="dialog-footer">
          <el-button
            v-loading="dialogLoading"
            type="primary"
            @click="updatePermession(id)"
            >{{ $t("upms.role.update") }}</el-button
          >
        </div>
      </template>
    </el-dialog>
  </div>
</template>
<script lang="ts">
import { getCurrentInstance, computed, reactive, toRefs, ref } from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { filterForm } from "@/utils/gcbd-util";
import {
  addObj,
  delObj,
  getPage,
  fetchRoleTree,
  permissionUpd,
  putObj
} from "@/api/upms/role";
import { tableOption } from "@/const/crud/upms/role";
import { fetchTree } from "@/api/upms/organ";
import { fetchMenuTree } from "@/api/upms/menu";
import { useUserStoreHook } from "@/store/modules/user";

export default {
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      tableOption: tableOption,
      dsScopeData: [],
      treeData: [],
      checkedKeys: [],
      checkedKeysData: [],
      checkedDsScope: [],
      defaultProps: {
        label: "name",
        value: "id"
      },
      page: {
        total: 0,
        currentPage: 1,
        pageSize: 20,
        ascs: "",
        descs: ""
      },
      menuIds: "",
      list: [],
      listLoading: true,
      form: {
        dsType: "",
        dsScope: "",
        roleCode: ""
      },
      id: undefined,
      roleCode: undefined,
      rolesOptions: undefined,
      dialogPermissionVisible: false,
      dialogLoading: false
    });
    const menuTree = ref(null);
    const scopeTree = ref(null);
    // 获取用户信息
    const userInfo = useUserStoreHook().userInfo;

    const permissions = computed(() => {
      return usePermissionStoreHook()?.permissions;
    });
    const permissionList = computed(() => {
      return {
        addBtn: permissions.value["sys:role:add"] ? true : false,
        delBtn: permissions.value["sys:role:del"] ? true : false,
        editBtn: permissions.value["sys:role:edit"] ? true : false,
        viewBtn: permissions.value["sys:role:get"] ? true : false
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
      data.listLoading = true;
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
      )
        .then(response => {
          data.list = response.data.records;
          data.page.total = response.data.total;
          data.page.currentPage = page.currentPage;
          data.page.pageSize = page.pageSize;
          data.listLoading = false;
        })
        .catch(() => {
          data.listLoading = false;
        });
    }

    function refreshChange() {
      getPageF(data.page);
    }

    function searchChange(param, done) {
      data.page.currentPage = 1;
      getPageF(data.page, filterForm(param));
      done();
    }

    function beforeOpen(done, type) {
      window.openType = type;
      fetchTree().then(response => {
        data.dsScopeData = response.data;

        if (data.form.dsScope) {
          data.checkedDsScope = data.form.dsScope.split(",");
        } else {
          data.checkedDsScope = [];
        }
      });
      done();
    }

    function handlePermission(row) {
      data.listLoading = true;
      fetchRoleTree(row.id)
        .then(response => {
          data.checkedKeys = [];
          data.checkedKeysData = [];
          data.checkedKeys = response.data;
          return fetchMenuTree();
        })
        .then(response => {
          data.treeData = response.data;
          data.checkedKeysData = resolveAllEunuchNodeId(
            data.treeData,
            data.checkedKeys,
            []
          );
          data.dialogPermissionVisible = true;
          data.id = row.id;
          data.roleCode = row.roleCode;
          data.listLoading = false;
        })
        .catch(function () {
          data.listLoading = false;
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

    function getNodeData(done) {
      done();
    }

    function handleDel(row, index) {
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
          data.list.splice(index, 1);

          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.delSuccess"),
            type: "success"
          });
        })
        .catch(function () {});
    }

    function handleSave(done, loading) {
      if (data.form.dsType == "1") {
        data.form.dsScope = scopeTree.value.getCheckedKeys().join(",");
      }

      addObj(data.form)
        .then(() => {
          getPageF(data.page);
          done();
          proxy.$notify({
            title: proxy.$t("mall.shopuser.success"),
            message: proxy.$t("mall.shopuser.createSuccess"),
            type: "success",
            duration: 2000
          });
        })
        .catch(() => {
          loading();
        });
    }

    function handleUpdate(row, index, done, loading) {
      if (data.form.dsType == "1") {
        data.form.dsScope = scopeTree.value.getCheckedKeys().join(",");
      }

      putObj(data.form)
        .then(() => {
          getPageF(data.page);
          done();
          proxy.$notify({
            title: proxy.$t("mall.shopuser.success"),
            message: proxy.$t("commons.updateSuccess"),
            type: "success",
            duration: 2000
          });
        })
        .catch(() => {
          loading();
        });
    }

    function updatePermession(id) {
      data.dialogLoading = true;
      data.menuIds = "";
      data.menuIds = menuTree.value
        .getCheckedKeys()
        .join(",")
        .concat(",")
        .concat(menuTree.value.getHalfCheckedKeys().join(","));
      permissionUpd({
        roleId: id,
        menuId: data.menuIds
      })
        .then(() => {
          data.dialogLoading = false;
          data.dialogPermissionVisible = false;
          fetchMenuTree()
            .then(() => {
              return fetchRoleTree(id);
            })
            .then(() => {
              proxy.$notify({
                title: proxy.$t("mall.shopuser.success"),
                message: proxy.$t("commons.updateSuccess"),
                type: "success",
                duration: 2000
              });
            });
        })
        .catch(() => {
          data.dialogLoading = false;
        });
    }
    // 默认的角色编码
    const roleCodes = [
      {
        label: "管理员",
        value: "ROLE_ADMIN"
      },
      {
        label: "店铺管理员",
        value: "ROLE_SHOP_USER"
      },
      {
        label: "供应商",
        value: "ROLE_SUPPLIER_USER"
      }
    ];
    // 自动筛选默认的角色编码
    function querySearchRoleCode(queryString: string, cb: any) {
      const results = queryString
        ? roleCodes.filter((item: any) => {
            return item
              ? item.value.toLowerCase().indexOf(queryString.toLowerCase()) ===
                  0
              : false;
          })
        : roleCodes;
      // call callback function to return suggestions
      cb(results);
    }
    // 选择默认的角色编码
    function handleSelectRoleCode(item: any) {
      if (item) {
        data.form.roleCode = item.value;
      } else {
        data.form.roleCode = "";
      }
    }
    return {
      ...toRefs(data),
      userInfo,
      permissions,
      permissionList,
      sortChange,
      getPageF,
      refreshChange,
      searchChange,
      beforeOpen,
      handlePermission,
      resolveAllEunuchNodeId,
      filterNode,
      getNodeData,
      handleDel,
      handleSave,
      handleUpdate,
      updatePermession,
      scopeTree,
      menuTree,
      querySearchRoleCode,
      handleSelectRoleCode
    };
  }
};
</script>
