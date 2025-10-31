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
    <!-- 平台管理 -->
    <basic-container>
      <el-card class="box-card">
        <template v-slot:header>
          <div class="clearfix">
            <span>{{ $t("upms.configstorage.config") }}</span>
          </div>
        </template>
        <avue-form
          v-model="form"
          style="padding-left: 30px"
          :option="tableOption"
          @submit="handleUpdate"
        />
      </el-card>
    </basic-container>
  </div>
</template>
<script lang="ts">
import { getCurrentInstance, onMounted, reactive, toRefs } from "vue";
import { putObj, getObj2, type ObjVO } from "@/api/upms/configstorage";
import { tableOption2 } from "@/const/crud/upms/configstorage";

export default {
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      form: {} as ObjVO,
      tableOption: tableOption2
    });
    onMounted(() => {
      handleGet();
    });
    function handleGet() {
      getObj2().then(response => {
        data.form = response.data ? response.data : {};
      });
    }

    function handleUpdate(form, done) {
      putObj(data.form)
        .then(response => {
          done();
          data.form = response.data;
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

    return { ...toRefs(data), handleGet, handleUpdate };
  }
};
</script>
<style lang="scss" scoped>
:deep(.el-card.is-always-shadow) {
  box-shadow: none;
}
</style>
