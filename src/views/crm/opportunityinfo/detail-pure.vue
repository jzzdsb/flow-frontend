<!--
 * @Author: vic
 * @Date: 2025-10-29 15:00:33
 * @LastEditors: vic
 * @LastEditTime: 2025-10-29 15:28:13
 * @Description:
-->
<script setup lang="ts">
import { reactive, ref, onMounted, watch } from "vue";
import { useRoute, onBeforeRouteUpdate } from "vue-router";
import { ElMessage } from "element-plus";
import { getObj, type ObjVO } from "@/api/crm/opportunityinfo";
import { tableOption as baseTableOption } from "@/const/crud/crm/opportunityinfo";
import ProductTableEditor from "@/components/crm/ProductTableEditor.vue";

defineOptions({ name: "OpportunityInfoDetailPure" });

// 纯详情模式下的表单配置：基于业务表配置，关闭操作菜单、提交/清空按钮，开启详情模式
const option = reactive<any>({
  ...baseTableOption,
  menu: false,
  submitBtn: false,
  emptyBtn: false,
  detail: true,
  // 在纯详情页面不需要索引、选择列等表格相关配置
  index: false,
  selection: false,
  // 详情页面无需导出/打印按钮，可根据需要保留
  excelBtn: false,
  printBtn: false,
  // 修复：为产品详情开启表单插槽，并在详情页显示该字段
  column: baseTableOption.column.map((col: any) => {
    if (col.prop === "productDetails") {
      return {
        ...col,
        hide: false,
        formslot: true,
        span: 24
      };
    }
    return col;
  })
});

const form = reactive<ObjVO>({});
const loading = ref<boolean>(true);
const route = useRoute();

async function loadDetailById(id?: string) {
  if (!id) {
    loading.value = false;
    ElMessage.error("缺少商机ID参数，无法加载详情");
    return;
  }
  try {
    loading.value = true;
    const resp = await getObj(id);
    const data = (resp as any)?.data ?? resp;
    // 覆盖表单数据（保持响应式）
    Object.keys(form).forEach(k => delete (form as any)[k]);
    Object.assign(form, data || {});
  } catch (e) {
    console.error(e);
    ElMessage.error("加载商机详情失败");
  } finally {
    loading.value = false;
  }
}

onMounted(async () => {
  const id = (route.query.id as string) || (route.params.id as string);
  await loadDetailById(id);
});

// 修复：同一组件实例下路由参数变化时，重新加载详情数据
onBeforeRouteUpdate(to => {
  const id = (to.query.id as string) || (to.params.id as string);
  loadDetailById(id);
});

// 兜底：监听 id 变化（某些场景 onBeforeRouteUpdate 不触发）
watch(
  () => [route.query.id, route.params.id],
  ([qid, pid]) => {
    const id = (qid as string) || (pid as string);
    loadDetailById(id);
  }
);
</script>

<template>
  <div class="pure-detail-wrapper">
    <div v-if="loading" class="loading-holder">
      <el-skeleton :rows="6" animated />
    </div>
    <div v-else class="detail-content">
      <avue-form v-model="form" :option="option">
        <!-- avue-form 的插槽命名为 v-slot:prop（不需要 -form 后缀） -->
        <template v-slot:productDetails="{ disabled }">
          <ProductTableEditor
            v-model="form.productDetails"
            :disabled="disabled"
          />
        </template>
      </avue-form>
    </div>
  </div>
</template>

<style scoped>
.pure-detail-wrapper {
  width: 100vw;
  min-height: 100vh;
  background: #fff;
  padding: 16px;
  box-sizing: border-box;
}
.loading-holder {
  padding: 24px;
}
.detail-content {
  max-width: 1200px;
  margin: 0 auto;
}
</style>
