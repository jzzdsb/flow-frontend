<template>
  <div>
    <el-dialog
      v-model="dialogVisible"
      title="储备项目审批"
      width="70%"
      :before-close="handleClose"
    >
      <el-row :gutter="30">
        <el-col :span="16">
          <section class="border-l-4 border-blue-600 pl-2">基本信息</section>
          <el-divider />
          <avue-form
            :key="reload"
            v-model="form"
            :option="formOption"
            :upload-preview="handleUploadPreview"
          />
          <section class="border-l-4 border-blue-600 pl-2 font-bold mt-2">
            关联项目
          </section>
          <el-divider />
          <el-table :data="linkData" style="width: 100%">
            <el-table-column prop="projectName" label="项目名称" />
            <el-table-column prop="projectCode" label="项目编号" />
            <el-table-column prop="projectStatus" label="项目状态" />
            <el-table-column prop="projectManager" label="项目经理" />
          </el-table>
        </el-col>
        <el-col :span="8">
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
        <el-space v-if="!isView">
          <el-button @click="closeDialog">取消</el-button>
          <el-button type="primary" @click="submitForm">提交</el-button>
        </el-space>
        <el-button @click="closeDialog">关闭</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script lang="ts" setup>
import { ref, useTemplateRef } from "vue";
import { getObj } from "@/api/pms/reserveprojectpool";
import { getTableOption } from "@/const/crud/pms/reserveprojectpool";
import { useFile } from "@/hooks/web/useFile";
import { approvalFormOption } from "@/const/crud/pms/approval";
import AuditTimeline from "@/components/pms/audit-timeline.vue";
const reload = ref(Math.random());

const formOption = ref({
  submitBtn: false,
  emptyBtn: false,
  labelWidth: 180,
  labelPosition: "right",
  detail: true,
  column: []
});
const dialogVisible = ref(false);
const form = ref({
  reserveProjectName: "",
  reserveProjectCode: "",
  responsibleDeptName: "",
  ownerName: "",
  reserveProjectSource: "",
  companyId: "",
  reserveProjectNature: "",
  priority: "",
  planStartTime: "",
  planEndTime: "",
  reserveProjectCategory: "",
  approvalStatus: "",
  submitTime: "",
  approvalTime: "",
  remark: "",
  fileList: ""
});
const { previewFile, FILE_CONST } = useFile();
const { openPreviewModal } = previewFile();
function handleUploadPreview(file) {
  openPreviewModal({
    id: file.url,
    name: file.name,
    systemName: FILE_CONST.FILE_BUCKET_CONST.PMS
  });
}
const linkData = ref([]);
//--------------------审批表单---------------------
const approvalFormRef = useTemplateRef("approvalFormRef");
const approvalForm = ref({
  approvalResult: "",
  remark: ""
});
const approvalOption = ref(approvalFormOption);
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
function submitForm() {
  approvalFormRef.value.validate(valid => {
    if (valid) {
      // TODO 提交审核
      closeDialog();
    }
  });
}
// 关闭弹窗
function closeDialog() {
  dialogVisible.value = false;
}
const isView = ref(true);
function openModal({ data, view = true }) {
  dialogVisible.value = true;
  isView.value = view;
  if (view) {
    approvalOption.value.detail = true;
  }
  if (data?.id) {
    getObj(data.id).then(result => {
      form.value = result.data;
      const { reserveProjectCategory } = result.data;
      if (reserveProjectCategory) {
        const columns = getTableOption(reserveProjectCategory).column;
        formOption.value.column = columns;
        reload.value = Math.random();
      }
    });
  }
}
defineExpose({
  openModal
});
</script>

<style scoped></style>
