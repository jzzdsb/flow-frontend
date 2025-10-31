<template>
  <div>
    <el-dialog
      v-model="open"
      :title="title"
      width="60%"
      :before-close="closeModal"
    >
      <avue-form
        ref="opinionFormRef"
        v-model="opinionForm"
        :option="opinionFormOption"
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
import { ref, useTemplateRef } from "vue";
import { formOption2 } from "@/const/crud/pms/implementationplan";
import { getObj } from "@/api/pms/implementationplan";
import { BUTTON_ENUM } from "../button_enum";
//--------------------表单---------------------
const opinionFormRef = useTemplateRef("opinionFormRef");
const opinionForm = ref<Recordable>({});
const opinionFormOption = ref(formOption2);

function handleSubmit(type = 1) {
  opinionFormRef.value.validate((valid: boolean) => {
    if (valid) {
      const data = opinionForm.value;
      Object.assign(data, { approvalStatus: type });
    }
  });
}

//--------------------弹窗---------------------
const open = ref(false);
const title = ref("综合评审意见提交");
function openModal(option: { data?: Recordable; type: BUTTON_ENUM }) {
  const { data } = option;
  open.value = true;
  if (data?.id) {
    getObj(data.id).then(({ data }) => {
      opinionForm.value = data;
    });
  }
}
function closeModal(done?: () => void) {
  open.value = false;
  opinionFormRef.value.resetForm();
  done && done();
}
defineExpose({
  openModal
});
</script>

<style scoped></style>
