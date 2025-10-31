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
    <!-- 系统管理 -->
    <basic-container>
      <el-card class="box-card">
        <template v-slot:header>
          <div class="clearfix">
            <span>{{ $t("upms.configstorage.config") }}</span>
          </div>
        </template>
        <el-form label-position="left" class="pl-[30px]">
          <el-form-item
            :label="$t('upms.configstorage.isSelf')"
            label-width="150"
            class="mt-2"
          >
            <div>
              <el-radio-group v-model="form.isSelf">
                <el-radio value="1">{{ $t("commons.yes") }}</el-radio>
                <el-radio value="0">{{ $t("commons.no") }}</el-radio>
              </el-radio-group>
              <br />
              <div class="jl-text-tips">
                {{ $t("upms.configstorage.isSelfTip") }}
              </div>
            </div>
          </el-form-item>
        </el-form>
        <div v-if="form.isSelf == '1'" class="mt-[-20px]">
          <avue-form
            style="padding-left: 30px"
            v-model="form"
            :option="tableOption"
            @submit="handleUpdate"
          />
        </div>
        <div v-else>
          <el-row justify="center" style="width: 100%">
            <el-button type="primary" @click="handleUpdate" icon="Check">{{
              $t("commons.submit")
            }}</el-button>
          </el-row>
        </div>
      </el-card>
    </basic-container>
  </div>
</template>
<script lang="ts">
import { getCurrentInstance, onMounted, reactive, toRefs } from "vue";
import { putObj, getObj2, type ObjVO } from "@/api/upms/configstorage";
import { tableOption } from "@/const/crud/upms/configstorage";

export default {
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      form: {} as ObjVO,
      tableOption: tableOption
    });
    onMounted(() => {
      handleGet();
    });
    function handleGet() {
      getObj2().then(response => {
        data.form = response.data ? response.data : {};
      });
    }

    function handleUpdate(form, done?) {
      putObj(data.form)
        .then(response => {
          done && done();
          data.form = response.data;
          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.updateSuccess"),
            type: "success"
          });
        })
        .catch(() => {
          done && done();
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
