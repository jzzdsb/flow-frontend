<template>
  <div>
    <el-dialog
      v-model="typeDialog"
      width="40%"
      title="选择项目类型"
      append-to-body
      :align-center="true"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :show-close="false"
    >
      <el-card shadow="never">
        <div class="flex flex-row justify-center items-center w-full h-24">
          <el-button
            v-for="dict in projectTypeDicts"
            :key="dict.value"
            type="primary"
            @click="selectProjectType(dict)"
          >
            {{ dict.label }}
          </el-button>
        </div>
      </el-card>
    </el-dialog>
    <el-dialog
      v-model="formDialogVisible"
      title="项目立项"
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
        <el-button v-if="isEdit" type="primary" @click="submitForm(1)"
          >保存
        </el-button>
        <el-button v-if="isEdit" type="primary" @click="submitForm(2)"
          >提交
        </el-button>
        <el-button
          v-if="BUTTON_ENUM.APPROVE === modalType"
          type="primary"
          @click="submitApprovalForm"
          >提交
        </el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script lang="ts" setup>
import { ref, useTemplateRef, watch } from "vue";
import { getFormOption } from "@/const/crud/pms/pmproject";
import { approvalFormOption } from "@/const/crud/pms/approval";
import { getObj, addObj, putObj, type ObjVO } from "@/api/pms/pmproject";
import { remote } from "@/api/upms/dict";
import { getObj as getPreObject } from "@/api/pms/pmpreproject";
import { generateCode } from "@/utils/pms/codeGenerate";
import { ElMessage } from "element-plus";
import { useFile } from "@/hooks/web/useFile";
import AuditTimeline from "@/components/pms/audit-timeline.vue";
import { BUTTON_ENUM } from "@/const/crud/pms/enum";
const emits = defineEmits(["refresh"]);

const modalType = ref<BUTTON_ENUM>(BUTTON_ENUM.VIEW);
const isEdit = ref(false);
const formOption = ref(getFormOption());
const formDialogVisible = ref(false);
const form = ref<ObjVO>({
  pmProjectType: ""
});
//--------------------文件预览---------------------
const { previewFile, FILE_CONST } = useFile();
const { openPreviewModal } = previewFile();
function handleUploadPreview(file) {
  openPreviewModal({
    id: file.url,
    name: file.name,
    systemName: FILE_CONST.FILE_BUCKET_CONST.PMS
  });
}

const typeDialog = ref(false);
const projectTypeDicts = ref([]);
function getTypeDictData() {
  remote("pms_pm_project_type").then(res => {
    projectTypeDicts.value = res.data;
  });
}
getTypeDictData();
function selectProjectType(dict) {
  form.value.pmProjectType = dict.value;
  typeDialog.value = false;
  formDialogVisible.value = true;
}
const formRef = useTemplateRef("formRef");

let oldPmPreProjectId = "";
watch(
  () => form.value.pmPreProjectId,
  (value, oldValue) => {
    if (value && value !== oldValue && value !== oldPmPreProjectId) {
      getPreObject(value).then(res => {
        const { data } = res;
        Object.assign(form.value, {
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
//--------------------审批表单---------------------
const approvalFormRef = useTemplateRef("approvalFormRef");
const approvalOption = ref(approvalFormOption);
const approvalForm = ref({
  approvalResult: "",
  remark: ""
});

// 审批记录
const approvalRecord = ref([
  {
    taskName: "提交申请",
    assignerName: "提交人",
    timestamp: "2018-04-15"
  },
  {
    taskName: "提交申请",
    assignerName: "提交人",
    timestamp: "2018-04-15"
  },
  {
    taskName: "提交申请",
    assignerName: "提交人",
    timestamp: "2018-04-15"
  }
]);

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
          pmProjectTeamVos,
          $responsibleDeptId,
          $companyId,
          $opportunityOrReserveId
        } = form.value;
        Object.assign(data, {
          opportunityOrReserveName: $opportunityOrReserveId || "",
          responsibleDeptName: $responsibleDeptId || "",
          companyName: $companyId || ""
        });
        if (Array.isArray(pmProjectTeamVos) && pmProjectTeamVos.length > 0) {
          const teams = pmProjectTeamVos.map(item => {
            return {
              ...item,
              userName: item.$userId || "",
              organName: item.$organId || ""
            };
          });
          Object.assign(data, { pmProjectTeamVos: teams });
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
  formDialogVisible.value = false;
}

function openModal({ data, type }) {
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
      oldPmPreProjectId = res.data.pmPreProjectId;
    });
  }
  typeDialog.value = false;
  if (type === BUTTON_ENUM.ADD) {
    form.value.projectCode = generateCode();
    form.value.pmPreProjectTeams = [{}];
    typeDialog.value = true;
  } else {
    formDialogVisible.value = true;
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
