<!--
  - Copyright (C) 2024
  - All rights reserved, Designed By GcbdNovaX
  - 注意：
  - 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
  - 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
  - 一经发现盗用、分享等行为，将追究法律责任，后果自负
-->
<!-- 系统基础信息管理和平台信息 用 -->
<template>
  <div>
    <el-tabs v-model="activeName" type="border-card">
      <el-tab-pane :label="$t('upms.tenant.baseInfo')" name="first">
        <br />
        <avue-form
          ref="crudRef"
          v-model="form"
          style="padding-left: 30px"
          :option="tableOption"
          :permission="permissionList"
          @submit="handleUpdate"
        >
          <template #companyLicense>
            <div>
              <el-image
                v-if="form.companyLicense"
                :src="form.companyLicense"
                :preview-src-list="[form.companyLicense]"
                :preview-teleported="true"
              />
              <div v-else><el-empty :image-size="20" /></div>
            </div>
          </template>
        </avue-form>
        <br />
      </el-tab-pane>
      <el-tab-pane
        v-if="!judgePlatformPage()"
        :label="$t('upms.tenant.packageInfo')"
        name="second"
      >
        <BuyTenantPackage />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script lang="ts">
import {
  getCurrentInstance,
  computed,
  reactive,
  toRefs,
  onMounted,
  watch,
  ref
} from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { getMyTenant, putObj } from "@/api/upms/tenant";
import { tableOption2 } from "@/const/crud/upms/tenant";
import BuyTenantPackage from "./buypackage/index.vue";
import { useUserStoreHook } from "@/store/modules/user";
import { judgePlatformPage } from "@/utils/gcbd-util";
export default {
  components: {
    BuyTenantPackage
  },
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      activeName: proxy.$route.query.buypackage == "true" ? "second" : "first",
      form: {
        logo: "",
        companyLicense: "",
        id: "",
        name: "",
        phone: "",
        email: ""
      },
      tableOption: tableOption2
    });

    // avue 对象
    const crudRef = ref();
    onMounted(() => {
      watch(
        () => useUserStoreHook().tenantInfo,
        () => {
          //监听租户到期信息是否被修动
          handleGet();
        },
        { immediate: true }
      );
      // 平台信息管理的不显示租户套餐信息
      if (judgePlatformPage()) {
        crudRef.value.tableOption.column.forEach(item => {
          if (item.prop == "companyName") {
            item.display = false;
          } else if (item.prop == "companyCode") {
            item.display = false;
          } else if (item.prop == "companyLicense") {
            item.display = false;
          } else if (item.prop == "expireTime") {
            item.display = false;
          } else if (item.prop == "packageId") {
            item.display = false;
          }
        });
      } else {
        crudRef.value.tableOption.column.forEach(item => {
          if (item.prop == "companyName") {
            item.display = true;
          } else if (item.prop == "companyCode") {
            item.display = true;
          } else if (item.prop == "companyLicense") {
            item.display = true;
          } else if (item.prop == "expireTime") {
            item.display = true;
          } else if (item.prop == "packageId") {
            item.display = true;
          }
        });
      }
    });
    // 表格按钮权限
    const permissionList = computed(() => {
      const permissions = usePermissionStoreHook()?.permissions;
      return {
        editBtn: !!permissions["sys:organ:edit"]
      };
    });

    // 获取数据
    function handleGet() {
      getMyTenant({}).then(response => {
        data.form = response.data;
      });
    }

    function handleUpdate(form, done) {
      putObj(form)
        .then(() => {
          done();
          handleGet();
          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.updateSuccess"),
            type: "success"
          });
        })
        .catch(() => {
          done();
        });
    }

    return {
      ...toRefs(data),
      permissionList,
      crudRef,
      judgePlatformPage,
      handleGet,
      handleUpdate
    };
  }
};
</script>
<style lang="scss" scoped>
:deep(.el-card.is-always-shadow) {
  box-shadow: none;
}
</style>
