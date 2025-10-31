<template>
  <div
    @click="handleOpen()"
    style="margin-top: 5px; color: #1b2a47"
    class="cursor-pointer w-[40px] flex-c"
  >
    <el-badge :value="logsFlag ? '' : logsLen" :max="99" :hidden="!logsFlag">
      <el-icon><Notification /></el-icon>
    </el-badge>
    <el-dialog
      :title="$t('layout.logs')"
      fullscreen
      v-model="box"
      width="80%"
      append-to-body
    >
      <logs />
    </el-dialog>
  </div>
</template>

<script lang="ts">
import logs from "./components/LogTable.vue";
import { useSettingStore } from "@/store/modules/settings";
import { useLogsStore } from "@/store/modules/logs";
import { computed, reactive, toRefs } from "vue";
export default {
  components: {
    logs
  },
  setup() {
    const data = reactive({
      box: false
    });
    const logsLen = computed(() => {
      return useLogsStore().logsList.length;
    });
    const logsFlag = computed(() => {
      return useSettingStore().logs && logsLen.value > 0 ? logsLen : 0;
    });
    function handleOpen() {
      data.box = true;
    }
    return {
      ...toRefs(data),
      handleOpen,
      logsLen,
      logsFlag
    };
  }
};
</script>
