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
      <el-card class="box-card">
        <template v-slot:header>
          <div class="clearfix">
            <span>{{ $t("upms.thirdpartyconfig.config") }}</span>
          </div>
        </template>
        <avue-form
          style="padding-left: 30px; margin-top: 20px"
          v-model="form"
          :option="tableOption"
          @submit="handleUpdate"
          :permission="permissionList"
        />
        <br />
      </el-card>
    </basic-container>
  </div>
</template>
<script lang="ts">
import { getCurrentInstance, computed, reactive, toRefs, onMounted } from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { getObj, putObj } from "@/api/upms/thirdpartyconfig";
import { tableOption } from "@/const/crud/upms/thirdpartyconfig";

export default {
  components: {},
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      form: {},
      tableOption: tableOption
    });

    onMounted(() => {
      handleGet();
    });

    const permissionList = computed(() => {
      const permissions = usePermissionStoreHook()?.permissions;
      return {
        addBtn: permissions["mall:thirdpartyconfig:add"] ? true : false,
        delBtn: permissions["mall:thirdpartyconfig:del"] ? true : false,
        editBtn: permissions["mall:thirdpartyconfig:edit"] ? true : false,
        viewBtn: permissions["mall:thirdpartyconfig:get"] ? true : false
      };
    });

    function handleGet() {
      getObj().then(response => {
        data.form = response.data ? response.data : {};
      });
    }

    function handleUpdate(form, done) {
      putObj(data.form)
        .then(() => {
          done();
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

    return { ...toRefs(data), permissionList, handleGet, handleUpdate };
  }
};
</script>
<style lang="scss" scoped>
.el-card.is-always-shadow {
  box-shadow: none;
}
</style>
