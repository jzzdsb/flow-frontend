<template>
  <div>
    <el-dialog v-model="open" title="方案评审" width="70%">
      <el-row :gutter="20">
        <el-col :span="modalType === BUTTON_ENUM.VIEW ? 24 : 18">
          <div>
            <span class="border-l-4 border-blue-500 pl-2 font-bold">
              方案初审
            </span>
            <el-divider />
            <div class="flex flex-row justify-between items-start">
              <avue-form
                ref="formRef"
                v-model="form"
                :option="formOption"
                :upload-preview="handleUploadPreview"
              />
              <!-- 审核记录 -->
              <AuditTimeline
                v-if="modalType === BUTTON_ENUM.VIEW"
                class="flex-shrink-0 w-72 ml-4"
                title="初审记录"
                :timelines="timelines"
              />
            </div>
          </div>
          <div class="mt-4">
            <span class="border-l-4 border-blue-500 pl-2 font-bold">
              各部门评审
            </span>
            <el-divider />
            <div class="flex flex-row justify-between items-start">
              <div class="flex-1">
                <el-tabs v-model="tabActiveName" @tab-change="handleChange">
                  <el-tab-pane
                    v-for="tab in tabs"
                    :key="tab.label"
                    :label="tab.label"
                    :name="tab.value"
                  />
                </el-tabs>
                <div class="pt-4">
                  <avue-form
                    v-model="deptAuditForm"
                    :option="deptAuditFormOption"
                    :upload-preview="handleUploadPreview"
                  />
                </div>
              </div>
              <!-- 审核记录 -->
              <AuditTimeline
                v-if="modalType === BUTTON_ENUM.VIEW"
                class="flex-shrink-0 w-72 ml-4"
                title="评审记录"
                :timelines="timelines"
              />
            </div>
          </div>
          <div class="mt-4">
            <span class="border-l-4 border-blue-500 pl-2 font-bold">
              综合评审意见签审
            </span>
            <el-divider />
            <div class="flex flex-row justify-between items-start">
              <div class="flex-1">
                <avue-form
                  v-model="allDeptFormData"
                  :option="allDeptFormOption"
                  :upload-preview="handleUploadPreview"
                />
                <avue-crud
                  :option="allDeptTableOption"
                  :data="allDeptTableData"
                />
              </div>
              <!-- 审核记录 -->
              <AuditTimeline
                v-if="modalType === BUTTON_ENUM.VIEW"
                class="flex-shrink-0 w-72 ml-4"
                title="签审记录"
                :timelines="timelines"
              />
            </div>
          </div>
        </el-col>
        <el-col
          v-if="[BUTTON_ENUM.APPROVE, BUTTON_ENUM.SIGN].includes(modalType)"
          :span="6"
        >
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
          <div class="h-4" />
          <AuditTimeline title="审核记录" :timelines="timelines" />
        </el-col>
        <el-col v-if="modalType === BUTTON_ENUM.VIEW" :span="6">
          <span class="font-bold">方案评审</span>
          <el-divider />
          <avue-form
            ref="reviewFormRef"
            v-model="reviewForm"
            :option="reviewFormOption"
          />
        </el-col>
      </el-row>
      <template #footer>
        <el-button @click="cancel">取 消</el-button>
        <el-button type="primary" @click="submit">确 定</el-button>
      </template>
    </el-dialog>
  </div>
</template>
<script lang="ts" setup>
import { ref, useTemplateRef } from "vue";
import {
  formOption as baseOption,
  formOption4,
  formOption5,
  tableOption1
} from "@/const/crud/pms/implementationplan";
import { approvalFormOption } from "@/const/crud/pms/approval";
import { getObj, type ObjVO } from "@/api/pms/pmpreproject";

import { useFile } from "@/hooks/web/useFile";
import { cloneDeep } from "lodash-es";
import AuditTimeline from "@/components/pms/audit-timeline.vue";
import { BUTTON_ENUM } from "../button_enum";
const emits = defineEmits(["refresh"]);

const open = ref(false);
const modalType = ref<BUTTON_ENUM>(BUTTON_ENUM.VIEW);

//--------------------初审表单信息---------------------
const optionClone = cloneDeep(baseOption);
optionClone.column = optionClone.column.map(item => {
  if (["creatorId", "createTime"].includes(item.prop)) {
    item.display = true;
  }
  return item;
});
optionClone.detail = true;
const formOption = ref(optionClone);
const form = ref<ObjVO>({});
const { previewFile, FILE_CONST } = useFile();
const { openPreviewModal } = previewFile();
function handleUploadPreview(file) {
  openPreviewModal({
    id: file.url,
    name: file.name,
    systemName: FILE_CONST.FILE_BUCKET_CONST.PMS
  });
}
function getBaseForm(id: string) {
  return getObj(id).then(res => {
    form.value = res.data;
  });
}
//--------------------部门评审---------------------
const tabActiveName = ref("first");
const tabs = ref([
  {
    label: "技术与产品研发中心",
    value: "first"
  },
  {
    label: "采购部",
    value: "second"
  },
  {
    label: "生产部",
    value: "third"
  }
]);
function handleChange(name) {
  tabActiveName.value = name;
}
const deptAuditFormOption = ref(formOption4);
const deptAuditForm = ref({});

//--------------------综合评审意见签审---------------------
const allDeptFormOption = ref(formOption5);
const allDeptFormData = ref({});
const allDeptTableOption = ref(tableOption1);
const allDeptTableData = ref([]);
//--------------------审批表单---------------------
const approvalFormRef = useTemplateRef("approvalFormRef");
const approvalOption = ref(approvalFormOption);
const approvalForm = ref({
  approvalResult: "",
  remark: ""
});
//--------------------评审---------------------
const reviewFormRef = useTemplateRef("reviewFormRef");
const reviewFormOption = ref({
  ...formOption4,
  detail: false
});
const reviewForm = ref({});
const timelines = ref([
  {
    taskName: "部门审核",
    creatorId: "张三",
    createTime: "2022-01-01 12:00:00",
    organId: "技术与产品研发中心"
  },
  {
    taskName: "部门审核",
    creatorId: "张三",
    createTime: "2022-01-01 12:00:00",
    organId: "技术与产品研发中心"
  },
  {
    taskName: "部门审核",
    creatorId: "张三",
    createTime: "2022-01-01 12:00:00",
    organId: "技术与产品研发中心"
  }
]);
//--------------------操作按钮---------------------

function submit() {}
function cancel() {
  open.value = false;
}
const title = ref("查看");
function openModal({ data, type }: { data: ObjVO; type: BUTTON_ENUM }) {
  open.value = true;
  modalType.value = type;
  if (type === BUTTON_ENUM.VIEW) {
    title.value = "实施组织方案详情";
  }
  if (type === BUTTON_ENUM.APPROVE) {
    title.value = "实施组织方案审批";
  }
  if (type === BUTTON_ENUM.SIGN) {
    title.value = "综合评审意见签审";
  }
  if (data?.id) {
    getBaseForm(data.id);
  }
}
defineExpose({
  openModal
});
</script>

<style scoped></style>
