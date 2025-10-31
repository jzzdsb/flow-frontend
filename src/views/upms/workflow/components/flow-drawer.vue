<template>
  <div>
    <el-drawer
      v-model="open"
      title="流程设置"
      append-to-body
      :z-index="2000"
      :show-close="false"
      size="100%"
    >
      <template #header="{ close }">
        <div class="flex justify-between items-center">
          <div>
            <el-button icon="ArrowLeft" :text="true" @click="close" />
            <span class="ml-2">{{ baseForm.name }}</span>
            <span class="ml-2 text-sm text-primary">
              当前版本:v{{ baseForm.version }}
            </span>
          </div>
          <div class="w-96">
            <el-segmented
              v-model="segmentedValue"
              :options="segmentedOptions"
              size="large"
              block
            />
          </div>

          <el-space>
            <el-button :loading="loading" type="primary" @click="publish(0)">
              保存
            </el-button>
            <!-- <el-button :loading="loading" type="primary" @click="publish(1)">
              发布
            </el-button> -->
          </el-space>
        </div>
      </template>

      <div class="h-full w-full">
        <div class="h-4" />
        <el-form
          v-show="segmentedValue === 'setting'"
          ref="baseFormRef"
          :model="baseForm"
          :rules="rules"
          label-width="auto"
        >
          <el-form-item label="流程名称" prop="name">
            <el-input v-model="baseForm.name" />
          </el-form-item>
          <el-form-item label="流程分组" prop="groupId">
            <el-select v-model="baseForm.groupId" placeholder="请选择">
              <el-option
                v-for="item in groupOptions"
                :key="item.value"
                :value="item.value"
                :label="item.label"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="流程描述" prop="remark">
            <el-input v-model="baseForm.remark" type="textarea" />
          </el-form-item>
          <el-form-item prop="adminUsers" label="流程管理员">
            <el-tree-select
              v-model="baseForm.adminUsers"
              :data="userData"
              multiple
              :render-after-expand="false"
              :props="{
                value: 'id',
                label: 'username',
                children: 'children'
              }"
              style="min-width: 400px"
            />
          </el-form-item>
        </el-form>
        <FlowDesign
          v-show="segmentedValue === 'flow'"
          :process="process"
          :fields="[]"
          :readOnly="readOnly"
        />
        <el-form
          v-show="segmentedValue === 'advanced'"
          ref="advancedFormRef"
          :model="advancedForm"
          :rules="advancedRules"
          label-width="auto"
          label-position="top"
        >
          <div class="flex flex-row items-end">
            <el-form-item label="发起人撤回" prop="cancelEnable">
              <el-switch
                v-model="advancedForm.cancelEnable"
                :active-value="1"
                :inactive-value="0"
              />
            </el-form-item>
            <el-form-item prop="cancelDay">
              允许撤回
              <el-input-number
                v-model="advancedForm.cancelDay"
                :disabled="cancelDisabeld"
                :min="1"
                :max="365"
              />天内发起的流程
            </el-form-item>
          </div>
          <el-form-item label="审批人重复处理" prop="duplicate">
            <el-radio-group v-model="advancedForm.duplicate">
              <el-radio
                v-for="item in duplicateOptions"
                :key="item.value"
                :value="item.value"
              >
                {{ item.label }}
              </el-radio>
            </el-radio-group>
          </el-form-item>
        </el-form>
      </div>
    </el-drawer>
  </div>
</template>
<script lang="ts" setup>
import { computed, ref, useTemplateRef } from "vue";
import type { FormInstance } from "element-plus";
import { ElMessage } from "element-plus";
import FlowDesign from "@/components/lowflow-design/index.vue";
import type {
  EndNode,
  FlowNode,
  StartNode
} from "@/components/lowflow-design/nodes/type";
import { publishModel, getModelById, getUserList } from "@/api/upms/workflow";
import { generateCode } from "@/utils/pms/codeGenerate";
import { remote } from "@/api/upms/dict";
const emits = defineEmits(["refresh"]);

//--------------------分段控制---------------------
const segmentedValue = ref("setting");
const segmentedOptions = [
  {
    label: "基础设置",
    value: "setting"
  },
  {
    label: "流程设计",
    value: "flow"
  },
  {
    label: "高级设置",
    value: "advanced"
  }
];
//--------------------基础设置---------------------
const baseFormRef = useTemplateRef<FormInstance>("baseFormRef");
const baseForm = ref({
  id: "",
  code: "",
  name: "",
  remark: "",
  version: 1,
  groupId: "",
  adminUsers: []
});
const rules = {
  name: [
    {
      required: true,
      message: "请输入流程名称"
    }
  ],
  adminUsers: [
    {
      required: true,
      message: "请选择流程管理员"
    }
  ],
  groupId: [
    {
      required: true,
      message: "请输入流程分组"
    }
  ]
};
const userData = ref([]);
const groupOptions = ref([]);
const duplicateOptions = ref([]);
function getFlowDicts() {
  getUserList().then(({ data }) => {
    userData.value = data;
  });
  remote("workflow_group").then(({ data }) => {
    groupOptions.value = data;
  });
  remote("workflow_duplicate").then(({ data }) => {
    duplicateOptions.value = data;
  });
}
getFlowDicts();
//--------------------流程设计---------------------
const initProcess: FlowNode = {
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
} as StartNode;
// 流程节点
const process = ref<FlowNode>({ ...initProcess });
// 是否只读
const readOnly = ref(false);

//--------------------高级设置---------------------
const advancedFormRef = useTemplateRef<FormInstance>("advancedFormRef");
const advancedForm = ref({
  // 发起人撤销
  cancelEnable: 0,
  cancelDay: 31,
  // 审批人重复处理
  duplicate: "repeat"
});
const advancedRules = {};
const cancelDisabeld = computed(() => !advancedForm.value.cancelEnable);

function reset() {
  baseForm.value = {
    id: "",
    code: "",
    name: "",
    remark: "",
    version: 1,
    groupId: "",
    adminUsers: []
  };
  process.value = { ...initProcess };
  advancedForm.value = {
    cancelEnable: 0,
    cancelDay: 31,
    duplicate: "repeat"
  };
}
//--------------------保存/发布---------------------
const loading = ref(false);
const publish = (enable = 0) => {
  baseFormRef.value.validate((valid: boolean) => {
    if (valid) {
      const data = {
        ...baseForm.value,
        ...advancedForm.value,
        process: process.value,
        enable: enable
      };
      if (!data?.id) {
        Object.assign(data, {
          sort: 0,
          version: 1,
          code: generateCode()
        });
      }
      loading.value = true;
      publishModel(data)
        .then(() => {
          reset();
          open.value = false;
          ElMessage.success("保存成功");
          emits("refresh");
        })
        .finally(() => {
          loading.value = false;
        });
    }
  });
};
const open = ref(false);

function openDrawer({ code }: { code?: string }) {
  open.value = true;
  if (code) {
    getModelById(code).then(({ data }) => {
      if (data) {
        const {
          process: processData,
          cancelEnable,
          cancelDay,
          duplicate,
          ...values
        } = data;
        baseForm.value = values;
        process.value = processData;
        advancedForm.value = {
          cancelEnable: cancelEnable,
          cancelDay: cancelDay,
          duplicate: duplicate
        };
      }
    });
  }
}
defineExpose({
  openDrawer
});
</script>

<style scoped></style>
