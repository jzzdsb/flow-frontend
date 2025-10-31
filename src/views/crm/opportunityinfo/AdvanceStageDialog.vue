<template>
  <el-dialog
    v-model="dialogVisible"
    :title="dialogTitle"
    width="500px"
    @close="handleClose"
  >
    <!-- 如果是已完成的商机（成功或失败），显示结果信息 -->
    <div v-if="isCompleted">
      <el-descriptions :column="1" border>
        <el-descriptions-item label="商机名称">{{ opportunity?.opportunityName }}</el-descriptions-item>
        <el-descriptions-item label="当前状态">{{ currentStageText }}</el-descriptions-item>
        <el-descriptions-item label="结果原因">
          {{ opportunity?.salesStage === '4' ? opportunity?.winReason : opportunity?.lostReason }}
        </el-descriptions-item>
      </el-descriptions>
    </div>

    <!-- 如果是谈判阶段，显示选择界面 -->
    <div v-else>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="选择结果" prop="stage">
          <el-radio-group v-model="form.stage">
            <el-radio value="4">成功</el-radio>
            <el-radio value="-1">失败</el-radio>
          </el-radio-group>
        </el-form-item>

        <el-form-item :label="reasonLabel" prop="reason">
          <el-input
            v-model="form.reason"
            type="textarea"
            :rows="4"
            :placeholder="reasonPlaceholder"
          />
        </el-form-item>
      </el-form>
    </div>

    <template #footer>
      <div v-if="!isCompleted">
        <el-button @click="handleClose">取消</el-button>
        <el-button type="primary" @click="handleConfirm">确认</el-button>
      </div>
      <div v-else>
        <el-button type="primary" @click="handleClose">关闭</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'

interface Props {
  visible: boolean
  opportunity: any
}

interface Emits {
  (e: 'update:visible', value: boolean): void
  (e: 'confirm', data: { stage: string, reason?: string }): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const formRef = ref<FormInstance>()

const form = reactive({
  stage: '4',
  reason: ''
})

const dialogVisible = computed({
  get: () => props.visible,
  set: (value) => emit('update:visible', value)
})

// 判断是否是已完成的商机
const isCompleted = computed(() => {
  return props.opportunity?.salesStage === '4' || props.opportunity?.salesStage === '-1'
})

const dialogTitle = computed(() => {
  if (isCompleted.value) {
    return '商机详情'
  }
  return '推进商机'
})

const currentStageText = computed(() => {
  if (props.opportunity?.salesStage === '4') return '成功'
  if (props.opportunity?.salesStage === '-1') return '失败'
  return ''
})

const reasonLabel = computed(() => {
  return form.stage === '4' ? '成功原因' : '失败原因'
})

const reasonPlaceholder = computed(() => {
  return form.stage === '4' ? '请输入成功原因...' : '请输入失败原因...'
})

const rules: FormRules = {
  stage: [{ required: true, message: '请选择结果', trigger: 'change' }],
  reason: [{ required: true, message: '请输入原因', trigger: 'blur' }]
}

const handleConfirm = async () => {
  if (!formRef.value) return

  const valid = await formRef.value.validate()
  if (valid) {
    emit('confirm', {
      stage: form.stage,
      reason: form.reason
    })
  }
}

const handleClose = () => {
  dialogVisible.value = false
  resetForm()
}

const resetForm = () => {
  form.stage = '4'
  form.reason = ''
  formRef.value?.clearValidate()
}

// 监听弹窗打开，重置表单
watch(() => props.visible, (newVal) => {
  if (newVal) {
    resetForm()
  }
})
</script>

<style scoped>
.el-descriptions {
  margin-top: 20px;
}
</style>
