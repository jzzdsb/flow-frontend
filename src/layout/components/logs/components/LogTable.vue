<template>
  <avue-crud :data="logsList" :option="option">
    <template #menu-left>
      <el-button
        type="primary"
        size="small"
        icon="el-icon-upload"
        @click="send"
        >{{ $t("layout.uploadToServer") }}</el-button
      >
      <el-button
        type="danger"
        size="small"
        icon="el-icon-delete"
        @click="clear"
        >{{ $t("layout.clearLocalLogs") }}</el-button
      >
    </template>
    <template #type="scope">
      <el-tag type="danger" size="small">{{ scope.label }}</el-tag>
    </template>
    <template #expand="props">
      <pre class="code">
        {{ props.row.stack }}
      </pre>
    </template>
  </avue-crud>
</template>

<script lang="ts">
import option from "@/const/crud/logs/logs";
import { computed, getCurrentInstance, reactive, toRefs } from "vue";
import { useLogsStore } from "@/store/modules/logs";
export default {
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      option: option
    });
    const logsList = computed(() => {
      return useLogsStore().logsList;
    });
    function send() {
      proxy
        .$confirm(
          proxy.$t("layout.confirmUploadLogs"),
          proxy.$t("commons.tip"),
          {
            confirmButtonText: proxy.$t("commons.confirm"),
            cancelButtonText: proxy.$t("commons.cancel"),
            type: "warning"
          }
        )
        .then(() => {
          useLogsStore()
            .sendLogs()
            .then(() => {
              proxy.$message({
                type: "success",
                message: proxy.$t("layout.sendSuccess")
              });
            });
        })
        .catch(() => {});
    }
    function clear() {
      proxy
        .$confirm(
          proxy.$t("layout.confirmClearLogs"),
          proxy.$t("commons.tip"),
          {
            confirmButtonText: proxy.$t("commons.confirm"),
            cancelButtonText: proxy.$t("commons.cancel"),
            type: "warning"
          }
        )
        .then(() => {
          useLogsStore().clearLogs();
          proxy.$message({
            type: "success",
            message: proxy.$t("layout.clearSuccess")
          });
        })
        .catch(() => {});
    }
    return {
      ...toRefs(data),
      logsList,
      send,
      clear
    };
  }
};
</script>
<style lang="scss" scoped>
.code {
  display: block;
  margin: 1em 0;
  font-family: monospace;
  font-size: 12px;
  white-space: pre;
}
</style>
