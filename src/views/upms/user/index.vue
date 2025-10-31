<!--
  - Copyright (C) 2024
  - All rights reserved, Designed By GcbdNovaX
  - 注意：
  - 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
  - 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
  - 一经发现盗用、分享等行为，将追究法律责任，后果自负
-->
<!-- 系统管理用户管理 -->
<template>
  <div class="user" style="border-top: solid 1px #eceef6">
    <basic-container>
      <el-row :gutter="5">
        <el-col :xs="24" :sm="24" :md="4">
          <el-card shadow="never">
            <avue-tree
              :option="treeOption"
              :data="treeData"
              @node-click="nodeClick"
            />
          </el-card>
        </el-col>
        <el-col :xs="24" :sm="24" :md="20" class="user__main">
          <avue-crud
            ref="crud"
            v-model="form"
            v-model:page="page"
            :option="tableOption"
            :permission="permissionList"
            :table-loading="listLoading"
            :before-open="beforeOpen"
            :data="list"
            @on-load="getPageF"
            @sort-change="sortChange"
            @search-change="searchChange"
            @refresh-change="refreshChange"
            @row-update="handleUpdate"
            @row-save="handleSave"
            @row-del="handleDel"
          >
            <template v-slot:lockFlag="scope">
              <el-tag
                size="small"
                effect="light"
                :type="scope.row.lockFlag == '0' ? 'success' : 'danger'"
                >{{ scope.label }}</el-tag
              >
            </template>
            <template v-slot:menu="scope">
              <el-button
                v-if="permissions['sys:user:password']"
                type="primary"
                link
                @click="editPasswordF(scope.row)"
                >{{ $t("upms.user.changePwd") }}</el-button
              >
              <el-button
                v-if="permissions['sys:loglogin:index']"
                type="primary"
                link
                @click="showLoglogin(scope.row)"
                >{{ $t("upms.user.log") }}</el-button
              >
            </template>
            <template v-slot:avatar="scope">
              <img style="height: 100px" :src="scope.row.avatar" />
            </template>
          </avue-crud>
        </el-col>
      </el-row>
      <el-dialog
        v-model="dialogVisible"
        :title="
          $t('upms.user.editUser') +
          selectRow.username +
          $t('upms.user.pwdSuffix')
        "
        width="40%"
      >
        <avue-form
          ref="form"
          v-model="form2"
          :option="option2"
          @submit="subPassword"
        />
      </el-dialog>
      <el-dialog
        v-model="dialogVisible2"
        :title="$t('upms.user.logPrefix') + selectRow.username + '】'"
        width="60%"
      >
        <avue-crud
          ref="crud"
          v-model:page="page2"
          :data="tableData2"
          :table-loading="tableLoading2"
          :option="tableOption2"
          :permission="permissionList2"
          @on-load="getPage2F"
          @search-change="searchChange2"
          @refresh-change="refreshChange2"
          @sort-change="sortChange2"
        />
      </el-dialog>
    </basic-container>
  </div>
</template>
<script lang="ts">
import { getCurrentInstance, computed, reactive, toRefs } from "vue";
import { addObj, delObj, getPage, putObj, editPassword } from "@/api/upms/user";
import { fetchTree } from "@/api/upms/organ";
import { tableOption } from "@/const/crud/upms/user";
import { tableOption as tableOption2 } from "@/const/crud/upms/loglogin";
import { getPage as getPage2 } from "@/api/upms/loglogin";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { filterForm } from "@/utils/gcbd-util";
import { cloneDeep } from "@pureadmin/utils";
import { Plus } from "@element-plus/icons-vue";

export default {
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      form2: {
        password: ""
      },
      option2: {
        column: [
          {
            label: proxy.$t("upms.user.newPwd"),
            prop: "password",
            rules: [
              {
                required: true,
                min: 6,
                message: proxy.$t("upms.user.min6Chars"),
                trigger: "change"
              }
            ]
          }
        ]
      },
      selectRow: {
        id: "",
        username: ""
      },
      dialogVisible: false,
      treeOption: {
        nodeKey: "id",
        addBtn: false,
        menu: false,
        defaultExpandAll: true,
        props: {
          label: "name",
          value: "id"
        }
      },
      treeData: [],
      tableOption: tableOption,
      checkedKeys: [],
      page: {
        page: 1,
        total: 0,
        currentPage: 1,
        pageSize: 20,
        descs: "",
        ascs: "",
        isAsc: false
      },
      list: [],
      listLoading: true,
      role: [],
      form: {
        avatar: undefined
      },
      dialogVisible2: false,
      tableData2: [],
      page2: {
        total: 0,
        currentPage: 1,
        pageSize: 20,
        ascs: "",
        descs: "create_time"
      },
      tableLoading2: false,
      tableOption2: tableOption2
    });
    const permissions = computed(() => {
      return usePermissionStoreHook()?.permissions;
    });
    const permissionList = computed(() => {
      return {
        addBtn: permissions.value["sys:user:add"] ? true : false,
        delBtn: permissions.value["sys:user:del"] ? true : false,
        editBtn: permissions.value["sys:user:edit"] ? true : false,
        viewBtn: permissions.value["sys:user:get"] ? true : false
      };
    });
    const permissionList2 = computed(() => {
      return {
        addBtn: permissions.value["sys:loglogin:add"] ? true : false,
        delBtn: permissions.value["sys:loglogin:del"] ? true : false,
        editBtn: permissions.value["sys:loglogin:edit"] ? true : false,
        viewBtn: permissions.value["sys:loglogin:get"] ? true : false
      };
    });

    (() => {
      init();
    })();

    function subPassword(form2, done) {
      form2.id = data.selectRow.id;
      editPassword(form2)
        .then(() => {
          done();
          proxy.$notify({
            title: proxy.$t("commons.success"),
            message: proxy.$t("commons.updateSuccess"),
            type: "success",
            duration: 2000
          });
          data.dialogVisible = false;
          data.form2.password = "";
        })
        .catch(() => {
          done();
        });
    }

    function editPasswordF(row) {
      data.selectRow = row;
      data.dialogVisible = true;
    }

    function init() {
      fetchTree().then(response => {
        data.treeData = response.data;
      });
    }

    function nodeClick(dataV) {
      data.page.page = 1;
      getPageF(data.page, {
        organId: dataV.id
      });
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
      data.listLoading = true;
      getPage(
        Object.assign(
          {
            current: page.currentPage,
            size: page.pageSize,
            descs: data.page.descs,
            ascs: data.page.ascs
          },
          params
        )
      ).then(response => {
        data.list = response.data.records;
        data.page.total = response.data.total;
        data.page.currentPage = page.currentPage;
        data.page.pageSize = page.pageSize;
        data.listLoading = false;
      });
    }

    function searchChange(params, done) {
      params = filterForm(params);
      data.page.currentPage = 1;
      getPageF(data.page, params);
      done();
    }

    function refreshChange() {
      getPageF(data.page);
    }

    function handleSave(row, done, loading) {
      row.avatar = row.avatar.length > 0 ? row.avatar[0] : "";
      addObj(filterForm(row))
        .then(() => {
          getPageF(data.page);
          proxy.$notify({
            title: proxy.$t("commons.success"),
            message: proxy.$t("mall.shopuser.createSuccess"),
            type: "success",
            duration: 2000
          });
          done();
        })
        .catch(() => {
          loading();
        });
    }

    function handleUpdate(row, index, done, loading) {
      row.avatar = row.avatar.length > 0 ? row.avatar[0] : "";
      putObj(filterForm(row))
        .then(() => {
          getPageF(data.page);
          done();
          proxy.$notify({
            title: proxy.$t("commons.success"),
            message: proxy.$t("commons.updateSuccess"),
            type: "success",
            duration: 2000
          });
        })
        .catch(() => {
          loading();
        });
    }

    function handleDel(row, index) {
      proxy
        .$confirm(
          proxy.$t("mall.shopuser.confirmDelete") +
            row.username +
            proxy.$t("mall.shopuser.continuePrompt"),
          proxy.$t("commons.tip"),
          {
            confirmButtonText: proxy.$t("commons.confirm"),
            cancelButtonText: proxy.$t("commons.cancel"),
            type: "warning"
          }
        )
        .then(() => {
          delObj(row.id).then(() => {
            data.list.splice(index, 1);
            proxy.$notify({
              title: proxy.$t("commons.success"),
              message: proxy.$t("commons.delSuccess"),
              type: "success",
              duration: 2000
            });
          });
        });
    }

    function beforeOpen(done, type) {
      window.openType = type;
      window.validForm = cloneDeep(data.form);
      if (type == "add") {
        data.form.avatar = [];
      } else {
        data.form.avatar = data.form.avatar ? [data.form.avatar] : [];
      }
      done();
    }

    function showLoglogin(row) {
      data.selectRow = row;
      data.tableData2 = [];
      data.page2.currentPage = 1;
      data.dialogVisible2 = true;
      getPage2F(data.page2);
    }

    function searchChange2(params, done) {
      params = filterForm(params);
      data.page2.currentPage = 1;
      getPage2F(data.page2, params);
      done();
    }

    function sortChange2(val) {
      const prop = val.prop
        ? val.prop.replace(/([A-Z])/g, "_$1").toLowerCase()
        : "";

      if (val.order == "ascending") {
        data.page2.descs = "";
        data.page2.ascs = prop;
      } else if (val.order == "descending") {
        data.page2.ascs = "";
        data.page2.descs = prop;
      } else {
        data.page2.ascs = "";
        data.page2.descs = "";
      }

      getPage2F(data.page2);
    }

    function getPage2F(page, params?: any) {
      data.tableLoading2 = true;
      getPage2(
        Object.assign(
          {
            current: page.currentPage,
            size: page.pageSize,
            descs: data.page2.descs,
            ascs: data.page2.ascs,
            createId: data.selectRow.id
          },
          params
        )
      )
        .then(response => {
          data.tableData2 = response.data.records;
          data.page2.total = response.data.total;
          data.page2.currentPage = page.currentPage;
          data.page2.pageSize = page.pageSize;
          data.tableLoading2 = false;
        })
        .catch(() => {
          data.tableLoading2 = false;
        });
    }

    function refreshChange2() {
      getPage2F(data.page2);
    }

    return {
      ...toRefs(data),
      permissions,
      permissionList,
      permissionList2,
      subPassword,
      editPasswordF,
      init,
      nodeClick,
      sortChange,
      getPageF,
      searchChange,
      refreshChange,
      handleSave,
      handleUpdate,
      handleDel,
      beforeOpen,
      showLoglogin,
      searchChange2,
      sortChange2,
      getPage2F,
      refreshChange2,
      Plus
    };
  }
};
</script>

<style lang="scss" scoped>
.avatar-uploader .avatar {
  width: 178px !important;
  height: 178px !important;
  display: block !important;
}
</style>
<style>
.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  text-align: center;
}
</style>
