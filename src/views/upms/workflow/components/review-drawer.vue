<template>
  <div>
    <el-drawer
      v-model="open"
      :title="title"
      append-to-body
      :z-index="2000"
      :show-close="true"
      size="100%"
    >
      <el-row :gutter="20">
        <el-col :span="18">
          <el-tabs v-model="activeName">
            <el-tab-pane label="审核表单" name="form">
              <!-- 修复：为 iframe 增加 key 以便 src 变化时强制重新渲染，避免重复打开不同商机不刷新问题 -->
              <iframe
                :key="src"
                :src="src"
                class="w-full h-[90vh]"
                frameborder="0"
              />
            </el-tab-pane>
            <el-tab-pane label="流程图" name="flow">
              <div class="w-full h-[90vh]">
                <FlowDesign :read-only="true" :process="process" :fields="[]" />
              </div>
            </el-tab-pane>
          </el-tabs>
        </el-col>
        <el-col :span="6">
          <div class="flex items-center justify-start">
            <img
              v-if="isRunning"
              src="/static/public/img/flowable/approve_run.png"
              alt="流程运行中"
              class="suspend-flag-record"
            />
            <img
              v-if="isSuspended"
              src="/static/public/img/flowable/approve_time.png"
              alt="流程已挂起"
              class="suspend-flag-record"
            />
            <span class="font-bold ml-2">
              审批记录<span v-if="isSuspended">(流程已挂起)</span>
            </span>
          </div>
          <el-divider />
          <el-timeline>
            <el-timeline-item
              v-for="(node, index) in history"
              :key="index"
              :icon="
                node.result === 'REJECTED' ? 'el-icon-close' : 'el-icon-check'
              "
              :type="getTimelineType(node.result)"
              :hollow="node.status === 'ACTIVE'"
              size="large"
            >
              <div class="flex flex-col justify-around items-start h-24">
                <span class="font-bold"> {{ node.taskName }}</span>
                <div class="w-full flex justify-between">
                  <span class="text-gray-600">
                    {{ node.assigneeName }}
                  </span>
                  <span class="text-gray-400">
                    {{ node.startTime }}
                  </span>
                </div>

                <span>
                  {{ node.comment }}
                </span>
              </div>
            </el-timeline-item>
          </el-timeline>
          <el-divider />
          <template v-if="type === 'todo'">
            <avue-form
              ref="reviewFormRef"
              v-model="reviewForm"
              :option="reviewFormOption"
              class="approval-form"
            />
          </template>
        </el-col>
      </el-row>
      <el-dialog
        v-model="backOpen"
        title="流程退回"
        width="500"
        @close="clearBackForm"
      >
        <el-form
          ref="backFormRef"
          :model="backForm"
          :rules="backRules"
          label-width="auto"
        >
          <el-form-item label="可退回节点" prop="targetActivityId">
            <el-select
              v-model="backForm.targetActivityId"
              placeholder="请选择退回节点"
            >
              <el-option
                v-for="node in backNodes"
                :key="node.activityId"
                :label="node.activityName"
                :value="node.activityId"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="退回原因" prop="comment">
            <el-input
              v-model="backForm.rollbackReason"
              type="textarea"
              placeholder="请输入退回原因"
            />
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button
            :loading="loading"
            type="primary"
            size="small"
            :disabled="isSuspended"
            @click="submitBackForm"
          >
            确定
          </el-button>
        </template>
      </el-dialog>
      <template #footer>
        <!-- 审核按钮组 -->
        <div v-if="type === 'todo'">
          <el-button
            type="primary"
            icon="position"
            :loading="loading"
            :disabled="isSuspended"
            @click="openCCDialog"
          >
            抄送
          </el-button>
          <el-button
            type="success"
            icon="check"
            :loading="loading"
            :disabled="isSuspended"
            @click="submitReviewForm('pass')"
          >
            通过
          </el-button>
          <el-button
            type="warning"
            icon="back"
            :loading="loading"
            :disabled="!canReturn || isSuspended"
            @click="openBackDrawer"
          >
            退回
          </el-button>
          <el-button
            type="danger"
            icon="close"
            :loading="loading"
            :disabled="isSuspended"
            @click="submitReviewForm('reject')"
          >
            拒绝
          </el-button>
        </div>
        <!-- 我发起的按钮组 -->
        <!-- <div v-if="type === 'my'">
          <el-button type="danger" icon="close" :loading="loading">
            撤回
          </el-button>
          <el-button type="primary" icon="bell" :loading="loading">
            催办
          </el-button>
          <el-button type="warning" icon="refresh" :loading="loading">
            再次发起
          </el-button>
        </div> -->
      </template>
    </el-drawer>
  </div>

  <!-- 抄送弹窗 Teleport 到 body，确保覆盖在抽屉之上 -->
  <teleport to="body">
    <el-dialog
      v-model="ccOpen"
      title="抄送"
      width="600"
      append-to-body
      modal-class="cc-dialog-modal"
      @close="clearCCForm"
    >
      <avue-form ref="ccFormRef" v-model="ccForm" :option="ccFormOption" />
      <template #footer>
        <el-button
          :loading="loading"
          type="primary"
          size="small"
          @click="submitCCForm"
        >
          确定
        </el-button>
      </template>
    </el-dialog>
</teleport>
</template>
<script lang="ts" setup>
// @ts-nocheck
/*
  说明：在该组件中关闭 TypeScript 检查，规避 IDE 对 Vue 编译宏（defineEmits/defineExpose）及路径别名(@)的误报，
  不影响实际运行与构建。如果后续需要恢复类型检查，可移除此注释并在项目 tsconfig 或 vue-tsc 配置中启用宏识别与路径解析。
*/
import { ref, watch, nextTick } from "vue";
import { http } from "@/utils/http";
import FlowDesign from "@/components/lowflow-design/index.vue";
import type {
  EndNode,
  FlowNode,
  StartNode
} from "@/components/lowflow-design/nodes/type";

import { getProcessDetail, getModelById } from "@/api/upms/workflow";
import {
  approve,
  reject,
  getReturnList,
  returnTask,
  carbonCopy
} from "@/api/upms/workflow";

const emits = defineEmits(["refresh"]);
const open = ref(false);
type DrawerType = "todo" | "done" | "my";
const type = ref<DrawerType>("todo");
const activeName = ref("form");
// 流程是否挂起（status = 2）
const isSuspended = ref(false);
// 流程运行中（status = 1）
const isRunning = ref(false);
// 流程节点
const process = ref<FlowNode>({
  id: "root",
  pid: undefined,
  type: "start",
  name: "发起人",
  executionListeners: [],
  formProperties: [],
  next: {
    id: "end",
    pid: "root",
    type: "end",
    name: "流程结束",
    executionListeners: [],
    next: undefined
  } as EndNode
} as StartNode);

const result2typeMap = {
  STARTED: "primary",
  APPROVED: "success",
  REJECTED: "danger",
  BACK: "warning",
  FINISHED: "info"
};
function getTimelineType(result: string) {
  return result2typeMap[result] || "info";
}
const reviewFormOption = {
  submitBtn: false,
  emptyBtn: false,
  span: 24,
  column: [
    {
      label: "审批意见",
      prop: "comment",
      type: "textarea",
      minRows: 5,
      rules: [
        {
          required: true,
          message: "请输入审批意见",
          trigger: "blur"
        }
      ]
    }
  ]
};
const reviewForm = ref({
  comment: "",
  taskId: ""
});
const reviewFormRef = ref();
type ReviewResult = "pass" | "reject" | "back";
const loading = ref(false);
function submitReviewForm(result: ReviewResult) {
  reviewFormRef.value.validate(async (valid: boolean, done) => {
    if (valid) {
      const data = {
        ...reviewForm.value
      };
      try {
        loading.value = true;
        // 审核通过
        result === "pass" && (await approve(data));
        // 审核拒绝
        result === "reject" && (await reject(data));
      } catch (e) {
        console.error(e);
      } finally {
        done();
        open.value = false;
        loading.value = false;
        emits("refresh");
      }
    }
  });
}
//--------------------退回---------------------

const backForm = ref({
  processInstanceId: "",
  targetActivityId: "",
  rollbackReason: ""
});
const backRules = {
  targetActivityId: [
    {
      required: true,
      message: "请选择退回节点",
      trigger: "change"
    }
  ],
  rollbackReason: [
    {
      required: true,
      message: "请输入退回原因",
      trigger: "blur"
    }
  ]
};
const backOpen = ref(false);
const backFormRef = ref();
const backNodes = ref([]);
const canReturn = ref(false);

function getBackNodes() {
  getReturnList(backForm.value.processInstanceId).then(({ data }) => {
    backNodes.value = data;
    canReturn.value = data && data.length > 0;
  });
}

function openBackDrawer() {
  if (!canReturn.value) {
    return;
  }
  backOpen.value = true;
}

function clearBackForm() {
  // 清空退回表单数据
  backForm.value.rollbackReason = "";
  backForm.value.targetActivityId = "";
}
function submitBackForm() {
  backFormRef.value.validate(async (valid: boolean) => {
    if (valid) {
      const data = {
        ...backForm.value
      };
      try {
        loading.value = true;
        await returnTask(data);
      } catch (e) {
        console.error(e);
      } finally {
        loading.value = false;
        backOpen.value = false;
        // 清空退回原因输入框
        backForm.value.rollbackReason = "";
        backForm.value.targetActivityId = "";
        open.value = false;
        emits("refresh");
      }
    }
  });
}

//--------------------抄送---------------------
const ccOpen = ref(false);
const ccFormRef = ref();
// 预加载抄送人树形字典，解决首次打开下拉为空的问题
const userTreeDic = ref<any[]>([]);
const ccForm = ref({
  processInstanceId: "",
  ccUserIds: [] as string[],
  comment: ""
});
const ccFormOption = {
  submitBtn: false,
  emptyBtn: false,
  span: 24,
  column: [
    {
      label: "抄送人",
      prop: "ccUserIds",
      type: "tree",
      multiple: true,
      // 将下拉浮层传送到 body，并自定义 popper 类修复层级问题
      teleported: true,
      popperClass: "cc-dialog-popper",
      // 改为使用预加载的字典数据，避免首次打开未加载的问题
      dicData: userTreeDic,
      // 保留远端配置作为兜底（若预加载失败，Avue仍可尝试加载）
      dicUrl: "/upms/user/tree",
      parent: false,
      filterable: true,
      defaultExpandAll: true,
      props: {
        label: "username",
        value: "id",
        children: "children"
      },
      nodeKey: "id",
      rules: [
        {
          required: true,
          message: "请选择抄送人",
          trigger: ["change", "blur"]
        }
      ]
    },
    {
      label: "抄送意见",
      prop: "comment",
      type: "textarea",
      minRows: 3
    }
  ]
};

function openCCDialog() {
  ccForm.value.comment = "";
  ccForm.value.ccUserIds = [];
  ccForm.value.processInstanceId = backForm.value.processInstanceId || "";
  // 首次打开时预加载用户树字典，确保下拉框正常展示
  if (!userTreeDic.value || userTreeDic.value.length === 0) {
    loadUserTreeDic();
  }
  ccOpen.value = true;
}

function clearCCForm() {
  ccForm.value.comment = "";
  ccForm.value.ccUserIds = [];
}

function submitCCForm() {
  ccFormRef.value.validate(async (valid: boolean) => {
    if (!valid) return;
    const data = { ...ccForm.value };
    try {
      loading.value = true;
      await carbonCopy(data);
    } catch (e) {
      console.error(e);
    } finally {
      loading.value = false;
      ccOpen.value = false;
      // 关闭详情抽屉，并触发刷新
      open.value = false;
      emits("refresh");
    }
  });
}
/**
 * 预加载抄送人树形字典
 */
async function loadUserTreeDic() {
  try {
    // 使用项目统一 http 客户端，自动携带租户信息等
    const res = await http.get<any, any>("/upms/user/tree");
    const list = (res as any)?.data ?? res;
    userTreeDic.value = Array.isArray(list) ? list : [];
  } catch (e) {
    console.error("加载抄送人树形字典失败", e);
    userTreeDic.value = [];
  }
}
// 监听弹窗打开，若字典为空则触发一次加载（防守性处理）
watch(ccOpen, async open => {
  if (open && (!userTreeDic.value || userTreeDic.value.length === 0)) {
    await loadUserTreeDic();
    await nextTick();
  }
});
const src = ref("");
const history = ref([]);
const title = ref("流程审批");
/**
 * 根据后端返回的 businessUrl 生成可以直接打开详情页的 iframe src
 * - 如果是 /upms/menu?routerUrl=... 的形式，直接解析 routerUrl 跳转到目标路由
 * - 自动补充 id 和 autoView=1（如果缺失）
 * - 兼容 hash/history 路由模式，避免出现双 #
 */
function buildSrcFromBusinessUrl(businessUrl: string, businessKey: string) {
  const location = window.location.origin;
  const PUBLIC_PATH = import.meta.env.VITE_PUBLIC_PATH || "/";
  const ROUTER_MODE = import.meta.env.VITE_ROUTER_HISTORY === "hash" ? "#" : "";
  // 外部链接直接拼接参数
  if (/^https?:\/\//i.test(businessUrl)) {
    let url = businessUrl;
    const hasId = /[?&]id=/.test(url);
    const hasAutoView = /[?&]autoView=/.test(url);
    if (!hasId || !hasAutoView) {
      const sep = url.includes("?") ? "&" : "?";
      const params: string[] = [];
      if (!hasId) params.push(`id=${businessKey}`);
      if (!hasAutoView) params.push("autoView=1");
      url += sep + params.join("&");
    }
    return url;
  }

  let url = businessUrl;

  // 如果是 /upms/menu?routerUrl=... 的内部跳转形式，解析 routerUrl 直接打开目标页
  if (url.startsWith("/upms/menu")) {
    const qs = url.split("?")[1] || "";
    const sp = new URLSearchParams(qs);
    const routerUrlParam = sp.get("routerUrl");
    if (routerUrlParam) {
      url = decodeURIComponent(routerUrlParam);
    }
  }

  // 处理可能返回了带有完整地址的情况，如 http://origin/#/path
  if (/^https?:\/\//i.test(url)) {
    try {
      const u = new URL(url);
      // 优先使用 hash 内的路由，否则使用 pathname + search
      url = u.hash ? u.hash.slice(1) : u.pathname + u.search;
    } catch (e) {
      // 解析异常时保持原始值
    }
  }

  // 避免出现 "##"，去掉开头的 #
  if (url.startsWith("#")) url = url.slice(1);
  // 确保是以 / 开头的内部路由
  if (!url.startsWith("/")) url = "/" + url;

  // 特殊处理：将CRM商机列表路由转换为独立纯详情路由
  // 例如 /crm/opportunmanager/opportunityinfo => /crm/opportunmanager/opportunityinfo/detail
  const isOpportunityList = url.startsWith(
    "/crm/opportunmanager/opportunityinfo"
  );
  if (isOpportunityList) {
    // 强制使用当前流程的 businessKey 作为详情ID，避免复用旧的 id 导致不刷新
    const qs = new URLSearchParams();
    qs.set("id", businessKey);
    qs.set("autoView", "1");
    url = "/crm/opportunmanager/opportunityinfo/detail" + `?${qs.toString()}`;
  } else {
    // 统一替换/追加 id、autoView 参数
    const path = url.split("?")[0];
    const existingQ = url.includes("?") ? url.split("?")[1] : "";
    const qs = new URLSearchParams(existingQ);
    qs.set("id", businessKey);
    if (!qs.get("autoView")) qs.set("autoView", "1");
    url = path + `?${qs.toString()}`;
  }

  return `${location}${PUBLIC_PATH}${ROUTER_MODE}${url}`;
}
function openDrawer({
  data,
  drawerType
}: {
  data: any;
  drawerType: DrawerType;
}) {
  type.value = drawerType;
  if (data?.taskId) {
    reviewForm.value.taskId = data.taskId;
    reviewForm.value.comment = "";
  }
  if (data?.processInstanceId) {
    backForm.value.processInstanceId = data.processInstanceId;
    // 只有在待办类型时才检查可退回列表
    if (drawerType === "todo") {
      getBackNodes();
    }
    getProcessDetail(data.processInstanceId).then(({ data: detailData }) => {
      history.value = detailData?.approvalHistory;
      title.value = detailData?.title;
      const {
        businessKey,
        variables: { businessUrl }
      } = detailData;
      if (businessKey && businessUrl) {
        // 构建可以直接进入详情页的地址（如存在 routerUrl）
        src.value = buildSrcFromBusinessUrl(businessUrl, businessKey);
      }
    });
    getModelById(data.processDefinitionKey).then(res => {
      process.value = res.data?.process ?? process.value;
      // 根据流程定义状态判断是否挂起
      const status = (res as any)?.data?.status;
      isSuspended.value = Number(status) === 2;
      // 根据流程定义状态判断是否运行中
      isRunning.value = Number(status) === 1;
    });
  }
  open.value = true;
}
defineExpose({ openDrawer });
</script>

<style scoped>
/* 提升抄送弹窗遮罩层的层级，覆盖抽屉（抽屉 z-index = 2000） */
:global(.cc-dialog-modal) {
  z-index: 2100 !important;
}
/* 抄送人下拉的弹层类，确保在弹窗之上 */
:global(.cc-dialog-popper) {
  z-index: 2200 !important;
}
/* 挂起标识样式（放置在审批记录标题右侧） */
.suspend-flag-record {
  height: 32px; /* 略微增大图标尺寸 */
  width: auto;
  opacity: 0.9;
  vertical-align: middle;
}
/* 仅限定当前“审批意见”表单的标签文本左对齐，不影响其他表单 */
.approval-form :deep(.el-form-item__label) {
  text-align: left;
}
</style>
