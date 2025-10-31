<template>
  <div>
    <el-dialog
      v-model="open"
      :title="title"
      width="60%"
      :before-close="closeModal"
    >
      <avue-crud ref="formRef" :option="formOption" :data="form" />
      <template #footer>
        <div class="flex flex-row justify-center items-center">
          <el-button @click="closeModal()">取消</el-button>
          <el-button type="primary" @click="handleSubmit(2)">提交</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>
<script lang="ts" setup>
import { ref, useTemplateRef } from "vue";
import { formOption3 } from "@/const/crud/pms/implementationplan";
import { getObj, type ObjVO } from "@/api/pms/implementationplan";
import { BUTTON_ENUM } from "../button_enum";
//--------------------表单---------------------
const formRef = useTemplateRef("formRef");
const form = ref<Recordable[]>([]);
const formOption = ref(formOption3);

function handleSubmit(type = 1) {
  formRef.value.validate((valid: boolean) => {
    if (valid) {
      console.log(form.value);
      const data = form.value;
      Object.assign(data, { approvalStatus: type });
    }
  });
}

//--------------------弹窗---------------------
const open = ref(false);
const title = ref("选择评审部门及人员");
function openModal(option: { data?: Recordable; type: BUTTON_ENUM }) {
  const { data } = option;
  open.value = true;
  if (data?.id) {
    getObj(data.id).then(({ data }) => {
      form.value = data;
    });
  }
}
function closeModal(done?: () => void) {
  open.value = false;
  formRef.value.resetForm();
  done && done();
}
defineExpose({
  openModal
});
</script>

<style scoped></style>
