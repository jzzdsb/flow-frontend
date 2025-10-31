<template>
  <div>
    <el-dialog
      v-model="open"
      :title="title"
      width="60%"
      :before-close="closeModal"
    >
      <avue-form
        ref="planFormRef"
        v-model="planForm"
        :option="planFormOption"
      />
      <template #footer>
        <div class="flex flex-row justify-center items-center">
          <el-button @click="closeModal()">取消</el-button>
          <el-button type="primary" @click="handleSubmit(1)">保存</el-button>
          <el-button type="primary" @click="handleSubmit(2)">提交</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>
<script lang="ts" setup>
import { ref, useTemplateRef, watch } from "vue";
import { formOption } from "@/const/crud/pms/implementationplan";
import { getObj, addObj, putObj } from "@/api/pms/implementationplan";
import { getObj as getProject } from "@/api/pms/pmproject";
import { BUTTON_ENUM } from "../button_enum";
const emits = defineEmits(["refresh"]);
//--------------------表单---------------------
const planFormRef = useTemplateRef("planFormRef");
const planForm = ref<Recordable>({});
const planFormOption = ref(formOption);
let oldPmProjectId = "";
watch(
  () => planForm.value.pmProjectId,
  (value, oldValue) => {
    if (value && value !== oldValue && value !== oldPmProjectId) {
      getProject(value).then(res => {
        const { data } = res;
        Object.assign(planForm.value, {
          projectName: data.projectName,
          projectCode: data.projectCode,
          responsibleDeptId: data.responsibleDeptId,
          responsibleDeptName: data.responsibleDeptName,
          companyId: data.companyId,
          companyName: data.companyName,
          projectLevel: data.projectLevel,
          projectCategory: data.projectCategory,
          confidential: data.confidential,
          pmProjectTeamVos: data.pmPreProjectTeams
        });
      });
    }
  }
);

function handleSubmit(type = 1) {
  planFormRef.value.validate(async (valid: boolean) => {
    if (valid) {
      const data = planForm.value;
      Object.assign(data, { approvalStatus: type });
      data?.id ? await putObj(data) : await addObj(data);
      closeModal();
      emits("refresh");
    }
  });
}

//--------------------弹窗---------------------
const open = ref(false);
const title = ref("组织实施方案提交");
function openModal(option: { data?: Recordable; type: BUTTON_ENUM }) {
  const { data, type = BUTTON_ENUM.ADD } = option;
  open.value = true;
  title.value =
    type === BUTTON_ENUM.ADD ? "组织实施方案提交" : "组织实施方案修改";
  if (data?.id) {
    getObj(data.id).then(res => {
      const { data } = res;
      Object.assign(planForm.value, data);
    });
  }
}
function closeModal(done?: () => void) {
  open.value = false;
  oldPmProjectId = "";
  planFormRef.value.resetForm();
  done && done();
}
defineExpose({
  openModal
});
</script>

<style scoped></style>
