<!--
  - Copyright (C) 2024
  - All rights reserved, Designed By GcbdNovaX
  - 注意：
  - 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
  - 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
  - 一经发现盗用、分享等行为，将追究法律责任，后果自负
-->
<template>
  <div class="execution">
    <basic-container>
      <avue-crud
        ref="crud"
        v-model:page="page"
        v-model="form"
        style="border: none"
        :data="tableData"
        :permission="permissionList"
        :table-loading="tableLoading"
        :option="tableOption"
        :before-open="beforeOpen"
        @on-load="getPageF"
        @refresh-change="refreshChange"
        @row-update="handleUpdate"
        @row-save="handleSave"
        @row-del="handleDel"
        @sort-change="sortChange"
        @search-change="searchChange"
      >
        <template v-slot:menu-left>
          <el-button type="success" size="small" @click="toApply()">{{
            $t("upms.tenantapply.settlementApplicationAddress")
          }}</el-button>
        </template>
        <template v-slot:menu="scope">
          <el-button
            v-if="
              permissions['mall:shopapply:verify'] && scope.row.status == '0'
            "
            type="primary"
            link
            icon="finished"
            @click="openVerifyView(scope.row)"
            >{{ $t("upms.tenantapply.review") }}</el-button
          >
        </template>
        <template v-slot:status="scope">
          <div>
            <el-tag
              v-if="scope.row.status == '0'"
              size="small"
              type="warning"
              >{{ $t("upms.tenantapply.inReview") }}</el-tag
            >
            <el-tag
              v-else-if="scope.row.status == '1'"
              size="small"
              type="success"
              >{{ $t("upms.tenantapply.approved") }}</el-tag
            >
            <el-tag
              v-else-if="scope.row.status == '2'"
              size="small"
              type="danger"
              >{{ $t("upms.tenantapply.notApproved") }}</el-tag
            >
          </div>
        </template>
      </avue-crud>
      <el-dialog
        v-model="dialogShopApply"
        :title="$t('upms.tenantapply.review')"
        width="40%"
      >
        <el-form
          ref="formNameRef"
          :model="applyForm"
          :rules="applyRules"
          :label-width="110"
        >
          <el-form-item
            :label="$t('upms.tenantapply.reviewStatus')"
            prop="status"
          >
            <el-radio-group v-model="applyForm.status" class="ml-4">
              <el-radio :value="1" size="large">{{
                $t("upms.tenantapply.pass")
              }}</el-radio>
              <el-radio :value="2" size="large">{{
                $t("upms.tenantapply.fail")
              }}</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item
            :label="$t('upms.tenantapply.reviewExplanation')"
            prop="applyDetail"
          >
            <el-input v-model="applyForm.applyDetail" type="textarea" />
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button
            v-loading="tableLoading"
            type="primary"
            @click="submitForm()"
            >{{ $t("upms.tenantapply.submitImmediately") }}</el-button
          >
        </template>
      </el-dialog>
    </basic-container>
  </div>
</template>
<script lang="ts">
import { getCurrentInstance, computed, reactive, toRefs, ref } from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import {
  getPage,
  addObj,
  putObj,
  delObj,
  verifyObj
} from "@/api/upms/tenantapply";
import { tableOption } from "@/const/crud/upms/tenantapply";

import { useUserStoreHook } from "@/store/modules/user";
import { filterForm } from "@/utils/gcbd-util";
export default {
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      form: {
        imgUrl: undefined,
        userAvatar: undefined,
        longitude: "",
        latitude: "",
        address: "",
        companyLicense: ""
      },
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
      tableOption: tableOption,
      dialogShopApply: false,
      applyForm: {
        status: 1,
        applyDetail: ""
      },
      applyRules: {
        status: [
          {
            required: true,
            message: proxy.$t("upms.tenantapply.selectReviewStatus"),
            trigger: "blur"
          }
        ],
        applyDetail: []
      },
      verifyRow: {
        id: ""
      },
      addressInfo: []
    });
    const formNameRef = ref(null);

    const userInfo = useUserStoreHook()?.userInfo;
    const permissions = usePermissionStoreHook()?.permissions;
    const permissionList = computed(() => {
      return {
        addBtn: permissions["upms:tenantapply:add"] ? true : false,
        delBtn: permissions["upms:tenantapply:del"] ? true : false,
        editBtn: permissions["upms:tenantapply:edit"] ? true : false,
        viewBtn: permissions["upms:tenantapply:get"] ? true : false
      };
    });

    function toApply() {
      const { href } = proxy.$router.resolve({
        path: "/upms/tenantapply/form"
      });
      window.open(href, "_blank");
    }

    function beforeOpen(done, type) {
      window.openType = type;
      window.tenantId = userInfo.tenantId;

      if (type == "add") {
        data.form.imgUrl = [];
        data.form.userAvatar = [];
      } else {
        data.form.userAvatar = [data.form.userAvatar];
        data.form.imgUrl = [data.form.imgUrl];
        data.addressInfo = [
          data.form.longitude,
          data.form.latitude,
          data.form.address
        ];
      }

      done();
    }

    function submitForm() {
      formNameRef.value.validate(valid => {
        if (valid) {
          data.tableLoading = true;
          verifyObj(
            Object.assign(
              {
                id: data.verifyRow.id
              },
              data.applyForm
            )
          )
            .then(() => {
              data.tableLoading = false;
              data.dialogShopApply = false;
              proxy.$message({
                showClose: true,
                message: proxy.$t("upms.tenantapply.reviewSuccessful"),
                type: "success"
              });
              getPageF(data.page);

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
              data.tableLoading = false;
            });
        } else {
          return false;
        }
      });
    }

    function openVerifyView(row) {
      data.dialogShopApply = true;
      data.verifyRow = row;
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
      row.imgUrl = row.imgUrl.length > 0 ? row.imgUrl[0] : "";
      row.userAvatar = row.userAvatar.length > 0 ? row.userAvatar[0] : "";
      const addressInfo = data.addressInfo;
      row.longitude = addressInfo[0];
      row.latitude = addressInfo[1];
      row.address = addressInfo[2];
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
      row.imgUrl = row.imgUrl.length > 0 ? row.imgUrl[0] : "";
      row.userAvatar = row.userAvatar.length > 0 ? row.userAvatar[0] : "";
      const addressInfo = data.addressInfo;
      row.longitude = addressInfo[0];
      row.latitude = addressInfo[1];
      row.address = addressInfo[2];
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

    function refreshChange() {
      getPageF(data.page);
    }

    return {
      ...toRefs(data),
      permissions,
      permissionList,
      toApply,
      beforeOpen,
      submitForm,
      openVerifyView,
      searchChange,
      sortChange,
      getPageF,
      handleDel,
      handleUpdate,
      handleSave,
      refreshChange,
      formNameRef
    };
  }
};
</script>
<style>
.avue-crud .el-card:not(.avue-crud__search, .avue-crud__pagination),
.avue-crud--card .el-card:not(.avue-crud__search, .avue-crud__pagination) {
  background-color: #fff;
}
</style>
