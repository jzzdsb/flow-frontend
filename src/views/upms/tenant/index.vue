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
      <div class="jl-text-tips ml-2">
        {{ $t("upms.tenant.syncTenantPackageTips") }}
      </div>
      <avue-crud
        ref="crud"
        v-model="form"
        v-model:page="page"
        :option="tableOption"
        :data="tableData"
        :permission="permissionList"
        :table-loading="tableLoading"
        :before-open="beforeOpen"
        @on-load="getPage"
        @search-change="searchChange"
        @refresh-change="refreshChange"
        @row-update="handleUpdate"
        @row-save="handleSave"
        @row-del="handleDel"
      >
        <template v-slot:menu="scope">
          <!-- <el-button type="primary" link @click="handleShopapply(scope.row)">{{
            $t("upms.tenant.shopEntryApplication")
          }}</el-button> -->
          <!-- <el-button
            v-if="permissions['sys:tenant:package:sync'] && scope.row.packageId"
            type="primary"
            link
            @click="syncTenantPackageF(scope.row)"
            >{{ $t("upms.tenant.syncTenantPackage") }}</el-button
          > -->
          <el-button
            v-if="permissions['sys:tenant:database:init']"
            type="primary"
            link
            @click="initTenantDataBaseF(scope.row)"
            >{{ $t("upms.tenant.initializeTenantDatabase") }}</el-button
          >
        </template>
        <template v-slot:status="scope">
          <el-switch
            v-model="scope.row.status"
            active-value="0"
            inactive-value="9"
            style="
              --el-switch-on-color: #13ce66;
              --el-switch-off-color: #ff4949;
            "
            inline-prompt
            active-icon="Check"
            inactive-icon="Close"
            :disabled="permissions['sys:tenant:status'] ? false : true"
            @change="changeStatus(scope.row)"
          />
        </template>
        <template v-slot:packageId="scope">
          <div>
            <el-select
              v-model="scope.row.packageId"
              filterable
              :placeholder="$t('upms.tenant.selectPackage')"
              :disabled="permissions['sys:tenant:package'] ? false : true"
              @change="changePackage(scope.row)"
            >
              <el-option
                v-for="item in dicPackage"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </div>
        </template>
        <template v-slot:expireTime="scope">
          <div>
            <el-date-picker
              v-model="scope.row.expireTime"
              type="date"
              :disabled-date="disabledDate"
              :placeholder="$t('upms.tenant.selectDate')"
              format="YYYY-MM-DD 00:00:00"
              valueFormat="YYYY-MM-DD 00:00:00"
              :readonly="permissions['sys:tenant:expiretime'] ? false : true"
              @change="changeExpireTime(scope.row)"
            />
          </div>
        </template>
        <template v-slot:expireTime-form="scope">
          <span v-if="scope.type == 'view'" class="ml-[8px]">{{
            form.expireTime
          }}</span>
          <el-date-picker
            v-else
            v-model="form.expireTime"
            type="date"
            :disabled-date="disabledDate"
            :placeholder="$t('upms.tenant.selectDate')"
            format="YYYY-MM-DD 00:00:00"
            valueFormat="YYYY-MM-DD 00:00:00"
          />
        </template>

        <template #companyLicense-form="scope">
          <div v-if="scope.type == 'view'">
            <el-image
              :src="form.companyLicense"
              :preview-src-list="[form.companyLicense]"
              :preview-teleported="true"
            />
          </div>
          <div v-else>
            <SingleImgUpload
              v-model:value="form.companyLicense"
              :needToken="false"
              actionUrl="/upms/file/upload/out?fileType=image&dir=tenantapply/"
            />
          </div>
        </template>
      </avue-crud>
    </basic-container>
  </div>
</template>
<script lang="ts">
import {
  getCurrentInstance,
  computed,
  reactive,
  toRefs,
  ref,
  h,
  markRaw
} from "vue";
import { useUserStoreHook } from "@/store/modules/user";
import {
  addObj,
  delObj,
  getPage as getPageApi,
  putObj,
  putObjStatus,
  putObjExpireTime,
  initTenantDataBase,
  syncTenantPackage,
  putObjPackage
} from "@/api/upms/tenant";
import { tableOption } from "@/const/crud/upms/tenant";
import { filterForm } from "@/utils/gcbd-util";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { ElText } from "element-plus";
import { WarningFilled } from "@element-plus/icons-vue";
export default {
  setup() {
    const { proxy } = getCurrentInstance();
    const crud = ref();
    const data = reactive({
      form: {
        expireTime: "",
        logo: null
      } as any,
      tableOption: tableOption,
      tableData: [],
      checkedKeys: [],
      tableLoading: false,
      page: {
        total: 0,
        currentPage: 1,
        pageSize: 20,
        ascs: "",
        descs: "create_time"
      },
      paramsSearch: {},
      defaultProps: {
        label: "name",
        value: "id"
      },
      treeData: [],
      dialogLoading: false,
      id: undefined,
      roleCode: undefined,
      propsPackage: {
        label: "name",
        value: "id"
      },
      dicPackage: computed(() => {
        if (crud.value && crud.value.DIC.packageId) {
          return crud.value?.DIC.packageId.map(item => {
            return {
              label: item.name,
              value: item.id
            };
          });
        }
        return [];
      })
    });
    // 获取权限
    const permissions = usePermissionStoreHook().permissions;
    const permissionList = computed(() => {
      return {
        addBtn: permissions["sys:tenant:add"] ? true : false,
        delBtn: permissions["sys:tenant:del"] ? true : false,
        editBtn: permissions["sys:tenant:edit"] ? true : false,
        viewBtn: permissions["sys:tenant:get"] ? true : false
      };
    });

    function getPage(page, params?: any) {
      data.tableLoading = true;
      getPageApi(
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
        .$confirm(
          proxy.$t("upms.tenant.confirmDeleteTenant"),
          proxy.$t("commons.tip"),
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
          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.delSuccess"),
            type: "success"
          });
          getPage(data.page);
        });
    }

    function handleUpdate(row, index, done, loading) {
      row.logo = row.logo.length > 0 ? row.logo[0] : "";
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
      row.logo = row.logo.length > 0 ? row.logo[0] : "";
      addObj(row)
        .then(() => {
          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.addSuccess"),
            type: "success"
          });
          done();
          getPage(data.page);
          // 弹框提示需要重新登录系统才能看到新增的租户
          proxy
            .$confirm(
              proxy.$t("upms.tenant.addTenantTip"),
              proxy.$t("commons.tip"),
              {
                confirmButtonText: proxy.$t("commons.confirm"),
                cancelButtonText: proxy.$t("commons.cancel"),
                type: "warning"
              }
            )
            .then(function () {
              // 刷新报错就直接退出登录
              setTimeout(() => {
                useUserStoreHook().logOut();
              }, 10);
            });
        })
        .catch(() => {
          loading();
        });
    }

    function searchChange(params, done) {
      params = filterForm(params);
      data.paramsSearch = params;
      data.page.currentPage = 1;
      getPage(data.page, params);
      done();
    }

    function refreshChange() {
      getPage(data.page);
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

    function beforeOpen(done, type) {
      window.openType = type;
      if (type == "add") {
        data.form.logo = [];
      } else {
        data.form.logo = [data.form.logo];
      }
      done();
    }
    // 店铺入驻申请
    function handleShopapply(row) {
      window.open("#/mall/shop/shopapply/form?tenant_id=" + row.id, "_blank");
    }
    // 修改租户套餐
    function changePackage(row) {
      proxy
        .$confirm(
          proxy.$t("upms.tenant.confirmChangeTenantPackage"),
          proxy.$t("commons.tip"),
          {
            confirmButtonText: proxy.$t("commons.confirm"),
            cancelButtonText: proxy.$t("commons.cancel"),
            type: "warning"
          }
        )
        .then(function () {
          if (row && row.id)
            putObjPackage({
              id: row.id,
              packageId: row.packageId
            })
              .then(() => {
                getPage(data.page);
              })
              .catch(() => {
                getPage(data.page);
              });
        })
        .catch(() => {
          getPage(data.page);
        });
    }
    // 修改状态
    function changeStatus(row) {
      if (row && row.id)
        putObjStatus({
          id: row.id,
          status: row.status
        })
          .then(() => {
            getPage(data.page);
          })
          .catch(() => {
            getPage(data.page);
          });
    }
    // 修改过期时间
    function changeExpireTime(row) {
      proxy
        .$confirm(
          proxy.$t("upms.tenant.confirmChangeTenantExpiration"),
          proxy.$t("commons.tip"),
          {
            confirmButtonText: proxy.$t("commons.confirm"),
            cancelButtonText: proxy.$t("commons.cancel"),
            type: "warning"
          }
        )
        .then(function () {
          if (row && row.id)
            putObjExpireTime({
              id: row.id,
              expireTime: row.expireTime
            })
              .then(() => {
                getPage(data.page);
              })
              .catch(() => {
                getPage(data.page);
              });
        })
        .catch(() => {
          getPage(data.page);
        });
    }
    // 初始化租户数据库
    function initTenantDataBaseF(row) {
      proxy
        .$confirm(proxy.$t("commons.tip"), {
          confirmButtonText: proxy.$t("commons.confirm"),
          cancelButtonText: proxy.$t("commons.cancel"),
          message: h(
            ElText,
            { type: "danger" },
            {
              default: () =>
                proxy.$t("upms.tenant.confirmInitializeTenantData", {
                  name: row.name
                })
            }
          ),
          type: "warning"
        })
        .then(() => {
          proxy
            .$confirm(
              proxy.$t("upms.tenant.confirmInitTenantData2"),
              proxy.$t("commons.tip"),
              {
                confirmButtonText: proxy.$t("commons.confirm"),
                cancelButtonText: proxy.$t("commons.cancel"),
                type: "error",
                icon: markRaw(WarningFilled)
              }
            )
            .then(() => {
              data.tableLoading = true;
              initTenantDataBase({
                id: row.id
              })
                .then(() => {
                  proxy.$message({
                    message: proxy.$t("commons.actionSuccess"),
                    type: "success",
                    duration: 60 * 1000,
                    showClose: true
                  });
                })
                .catch(() => {
                  data.tableLoading = false;
                  data.dialogLoading = false;
                });
              // 超过  60 秒后自动关闭
              setTimeout(() => {
                proxy
                  .$confirm(
                    proxy.$t("upms.tenant.confirmInitTenantDataFinish", {
                      name: row.name
                    }),
                    proxy.$t("commons.tip"),
                    {
                      showCancelButton: false,
                      type: "success",
                      confirmButtonText: proxy.$t("commons.confirm")
                    }
                  )
                  .then(() => {
                    data.tableLoading = false;
                    data.dialogLoading = false;
                    getPage(data.page);
                  });
              }, 5 * 1000);
            })
            .catch(() => {
              data.tableLoading = false;
            });
        })
        .catch(() => {
          data.tableLoading = false;
        });
    }
    // 同步租户套餐
    function syncTenantPackageF(row) {
      proxy
        .$confirm(
          proxy.$t("upms.tenant.syncPackageRoleNotice"),
          proxy.$t("commons.tip"),
          {
            confirmButtonText: proxy.$t("commons.confirm"),
            cancelButtonText: proxy.$t("commons.cancel"),
            type: "warning"
          }
        )
        .then(function () {
          data.tableLoading = true;
          syncTenantPackage({
            id: row.id
          })
            .then(() => {
              data.tableLoading = false;
              proxy.$notify({
                title: proxy.$t("commons.success"),
                message: proxy.$t("upms.tenant.syncSuccessful"),
                type: "success",
                duration: 2000
              });
            })
            .catch(() => {
              data.dialogLoading = false;
            });
        });
    }
    // 禁用时间
    function disabledDate(time) {
      return time.getTime() < Date.now();
    }

    return {
      ...toRefs(data),
      permissions,
      permissionList,
      crud,
      getPage,
      handleDel,
      handleUpdate,
      handleSave,
      searchChange,
      refreshChange,
      resolveAllEunuchNodeId,
      filterNode,
      beforeOpen,
      handleShopapply,
      changeStatus,
      changeExpireTime,
      changePackage,
      disabledDate,
      initTenantDataBaseF,
      syncTenantPackageF
    };
  }
};
</script>
<style>
.el-button.is-link:focus,
.el-button.is-link:hover {
  color: #536dfe;
}
</style>
