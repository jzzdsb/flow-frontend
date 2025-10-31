<template>
  <div>
    <el-dialog
      v-model="open"
      title="项目实施决策"
      width="70%"
      :destroy-on-close="true"
    >
      <el-row :gutter="20">
        <el-col :span="isEdit ? 24 : 16">
          <avue-form ref="formRef" v-model="form" :option="formConfig" />

          <div v-if="!isEdit">
            <div class="font-bold my-4 text-gray-800 text-lg">
              各部门评审意见
            </div>
            <el-table :data="reviewData" style="width: 100%">
              <el-table-column prop="date" label="部门" />
              <el-table-column prop="name" label="各部门实施组织方案评审意见" />
            </el-table>
          </div>
        </el-col>
        <el-col v-if="!isEdit" :span="8">
          <avue-form
            ref="approvalFormRef"
            v-model="approvalForm"
            :option="approvalFormConfig"
          />
          <AuditTimeline title="审批记录" />
        </el-col>
      </el-row>
      <template #footer>
        <div class="flex flex-row justify-center items-center">
          <el-button @click="closeModal">取消</el-button>
          <el-button
            v-if="[BUTTON_ENUM.APPROVE].includes(modalType)"
            type="primary"
            @click="handleApprovalSubmit"
          >
            审批
          </el-button>
          <el-button v-if="isEdit" type="primary" @click="handleSubmit(1)">
            保存
          </el-button>
          <el-button v-if="isEdit" type="primary" @click="handleSubmit(2)">
            提交
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>
<script lang="ts" setup>
import { ref, useTemplateRef } from "vue";
import { formOption } from "@/const/crud/pms/implementationdecision";
import { approvalFormOption } from "@/const/crud/pms/approval";
import AuditTimeline from "@/components/pms/audit-timeline.vue";
import { BUTTON_ENUM } from "@/const/crud/pms/enum";
import { addObj, putObj, getObj } from "@/api/pms/implementationdecision";

const emits = defineEmits(["refresh"]);
//--------------------表单---------------------
const form = ref<Recordable>({});
const formConfig = ref(formOption);
const formRef = useTemplateRef("formRef");
const reviewData = ref([]);
function handleSubmit(type = 1) {
  formRef.value.validate(async (valid: boolean) => {
    if (valid) {
      const data = form.value;
      Object.assign(data, { approvalStatus: type });
      data?.id ? await putObj(data) : await addObj(data);
      emits("refresh");
    }
  });
}
//--------------------审批表单---------------------
const approvalForm = ref({});
const approvalFormConfig = ref(approvalFormOption);
const approvalFormRef = useTemplateRef("approvalFormRef");
function handleApprovalSubmit() {
  approvalFormRef.value.validate((valid: boolean) => {
    if (valid) {
      console.log(approvalForm.value);
      emits("refresh");
    }
  });
}
//--------------------弹窗---------------------
const open = ref(false);
const modalType = ref<BUTTON_ENUM>(BUTTON_ENUM.ADD);
const isEdit = ref(false); // 表单是否可编辑
function openModal(option: { type: BUTTON_ENUM; data?: Recordable }) {
  const { type = BUTTON_ENUM.ADD, data } = option;
  modalType.value = type;
  open.value = true;
  // 是否表单详情模式
  const canEdit = [BUTTON_ENUM.ADD, BUTTON_ENUM.EDIT].includes(type);
  isEdit.value = canEdit;
  formConfig.value.detail = !canEdit;
  // 是否审批模式
  approvalFormConfig.value.detail = type !== BUTTON_ENUM.APPROVE;

  if (data?.id) {
    getObj(data.id).then(({ data }) => {
      form.value = data;
    });
  }
}
function closeModal() {
  open.value = false;
}

defineExpose({
  openModal
});
</script>

<style scoped></style>
