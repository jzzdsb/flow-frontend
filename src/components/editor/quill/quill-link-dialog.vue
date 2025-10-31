<template>
  <div>
    <div>
      <el-dialog
        v-if="!disabled"
        v-model="linkDialog.visible"
        width="50%"
        title="链接设置"
        append-to-body
      >
        <el-tabs v-model="linkDialog.tabsValue">
          <el-tab-pane label="自定义链接" name="first"
            ><el-input
              v-model="linkDialog.link"
              placeholder="输入链接"
              clearable
          /></el-tab-pane>
        </el-tabs>
        <template #footer>
          <div class="dialog-footer">
            <el-button type="primary" @click="handleConfirm">
              {{ $t("login.definite") }}
            </el-button>
          </div>
        </template>
      </el-dialog>
    </div>
  </div>
</template>
<script lang="ts">
import {
  reactive,
  toRefs,
  computed,
  getCurrentInstance,
  defineAsyncComponent,
  defineComponent
} from "vue";
export default defineComponent({
  props: {
    shopId: {
      type: String
    },
    clientType: {
      type: String,
      default: ""
    },
    value: {
      type: String
    },
    disabled: {
      type: Boolean,
      default: false
    }
  },
  setup(props, { expose }) {
    const { proxy } = getCurrentInstance();
    let resolvePromise: (value: string) => void;

    const data = reactive({
      linkDialog: {
        visible: false,
        tabsValue: "first",
        link: props.value
      }
    });
    // 保存链接
    const handleConfirm = () => {
      data.linkDialog.visible = false;
      resolvePromise(data.linkDialog.link);
    };
    const confirm = (link: string) => {
      data.linkDialog.link = link;
      data.linkDialog.visible = true;
      return new Promise<string>(resolve => {
        resolvePromise = resolve;
      });
    };
    const focusHandler = e => {
      console.log("focusHandler");
      e.target.blur();
    };
    expose({ confirm });
    return {
      ...toRefs(data),
      focusHandler,
      handleConfirm
    };
  }
});
</script>
