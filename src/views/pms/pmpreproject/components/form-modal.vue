<template>
  <div>
    <el-dialog
      v-model="open"
      title="项目预立项"
      width="70%"
      :before-close="handleClose"
    >
      <el-row :gutter="30">
        <el-col :span="isEdit ? 24 : 16">
          <avue-form
            ref="formRef"
            v-model="form"
            :option="formOption"
            :upload-preview="handleUploadPreview"
          >
            <template #projectGradingReasonId-desc>
              <span>还未定级？</span>
              <!--TODO 跳转项目定级 -->
              <router-link to="/pms"> 前往定级 </router-link>
            </template>
          </avue-form>
        </el-col>
        <el-col v-if="!isEdit" :span="8">
          <div class="flex flex-row justify-between items-center">
            <span class="font-bold">审批</span>
            <span>流程图</span>
          </div>
          <el-divider />
          <avue-form
            ref="approvalFormRef"
            v-model="approvalForm"
            :option="approvalOption"
          />

          <AuditTimeline title="审批记录" />
        </el-col>
      </el-row>
      <div class="flex flex-row justify-center items-center mt-6">
        <el-button @click="closeDialog"> 关闭 </el-button>
        <el-button v-if="isEdit" type="primary" @click="submitForm(1)">
          保存
        </el-button>
        <el-button v-if="isEdit" type="primary" @click="submitForm(2)">
          提交
        </el-button>
        <el-button
          v-if="BUTTON_ENUM.APPROVE === modalType"
          type="primary"
          @click="submitApprovalForm"
        >
          提交
        </el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script lang="ts" setup>
import { ref, useTemplateRef } from "vue";
import { getFormOption } from "@/const/crud/pms/pmpreproject";
import { approvalFormOption } from "@/const/crud/pms/approval";
import { getObj, addObj, putObj, type ObjVO } from "@/api/pms/pmpreproject";
import { generateCode } from "@/utils/pms/codeGenerate";
import { ElMessage } from "element-plus";
import { useFile } from "@/hooks/web/useFile";
import AuditTimeline from "@/components/pms/audit-timeline.vue";
import { BUTTON_ENUM } from "@/const/crud/pms/enum";
const emits = defineEmits(["refresh"]);
const isEdit = ref(false);
const modalType = ref(BUTTON_ENUM.VIEW);
const formOption = ref(getFormOption());
const open = ref(false);
const form = ref<ObjVO>({});
const formRef = useTemplateRef("formRef");
const { previewFile, FILE_CONST } = useFile();
const { openPreviewModal } = previewFile();
function handleUploadPreview(file) {
  openPreviewModal({
    id: file.url,
    name: file.name,
    systemName: FILE_CONST.FILE_BUCKET_CONST.PMS
  });
}
//--------------------审批表单---------------------
const approvalFormRef = useTemplateRef("approvalFormRef");
const approvalOption = ref(approvalFormOption);
const approvalForm = ref({
  approvalResult: "",
  remark: ""
});

const handleClose = (done: () => void) => {
  done();
};
// 提交审核
function submitForm(type = 1) {
  formRef.value.validate(async (valid, done) => {
    if (valid) {
      // 提交审核
      try {
        const data = {
          ...form.value,
          submitStatus: type
        };
        const {
          pmPreProjectTeams,
          $responsibleDeptId,
          $companyId,
          $opportunityOrReserveId
        } = form.value;
        Object.assign(data, {
          opportunityOrReserveName: $opportunityOrReserveId || "",
          responsibleDeptName: $responsibleDeptId || "",
          companyName: $companyId || ""
        });
        if (Array.isArray(pmPreProjectTeams) && pmPreProjectTeams.length > 0) {
          const teams = pmPreProjectTeams.map(item => {
            return {
              ...item,
              userName: item.$userId || "",
              organName: item.$organId || ""
            };
          });
          Object.assign(data, { pmPreProjectTeams: teams });
        } else {
          ElMessage.error("请添加团队成员");
          done();
          return;
        }
        if (modalType.value === BUTTON_ENUM.ADD) {
          await addObj(data);
        }
        if (modalType.value === BUTTON_ENUM.EDIT) {
          await putObj(data);
        }
        closeDialog();
        emits("refresh");
      } catch (error) {
      } finally {
        done();
      }
    }
  });
}
// 提交审核
function submitApprovalForm() {
  approvalFormRef.value.validate(valid => {
    if (valid) {
      // TODO 提交审核
      closeDialog();
      emits("refresh");
    }
  });
}
// 关闭弹窗
function closeDialog() {
  open.value = false;
}

function openModal({ data, type }) {
  open.value = true;
  modalType.value = type;
  // 是否表单详情模式
  const canEdit = [BUTTON_ENUM.ADD, BUTTON_ENUM.EDIT].includes(type);
  isEdit.value = canEdit;
  formOption.value.detail = !canEdit;
  // 是否审批模式
  approvalOption.value.detail = type !== BUTTON_ENUM.APPROVE;

  if (data?.id) {
    getObj(data.id).then(res => {
      form.value = res.data;
    });
  }
  if (type === BUTTON_ENUM.ADD) {
    form.value.projectCode = generateCode();
    form.value.pmPreProjectTeams = [{}];
  }
  if (formRef.value) {
    formRef.value.dicInit();
  }
}
defineExpose({
  openModal
});
</script>

<style scoped></style>
