<template>
  <!-- 跟进弹框 -->
  <el-dialog
    v-model="visibleShow"
    width="950px"
    :title="`${opportunityName} - 商机跟进`"
    @close="cancel()"
    class="follow-dialog"
    :close-on-click-modal="false"
  >
    <div class="follow-up-container">
      <!-- 跟进记录列表 -->
      <div class="follow-up-list">
        <div class="list-header">
          <div class="header-left">
            <h3>跟进历史</h3>
            <el-tag v-if="followUpList.length > 0" type="info" size="small">
              共 {{ followUpList.length }} 条记录
            </el-tag>
          </div>
          <div class="header-right">
            <el-button type="primary" size="default" @click="showAddForm = true">
              <el-icon><Plus /></el-icon>
              添加跟进
            </el-button>
          </div>
        </div>

        <div class="list-content" v-loading="loading">
          <div v-if="followUpList.length === 0" class="empty-state">
            <el-empty description="暂无跟进记录">
              <el-button type="primary" @click="showAddForm = true">立即添加</el-button>
            </el-empty>
          </div>
          <div v-else class="table-container">
            <!-- 使用 el-table 替代自定义表格 -->
            <el-table
              :data="followUpList"
              stripe
              border
              height="450"
              class="follow-table"
            >
              <el-table-column prop="createTime" label="跟进时间" width="160" sortable>
                <template #default="{ row }">
                  <div class="time-cell">
                    <el-icon><Clock /></el-icon>
                    <span>{{ formatTime(row.createTime) }}</span>
                  </div>
                </template>
              </el-table-column>

              <el-table-column prop="followType" label="跟进方式" width="120" align="center">
                <template #default="{ row }">
                  <el-tag :type="getMethodTagType(row.followType)" size="small">
                    {{ getFollowTypeText(row.followType) }}
                  </el-tag>
                </template>
              </el-table-column>

              <el-table-column prop="followContent" label="跟进内容" min-width="200" show-overflow-tooltip>
                <template #default="{ row }">
                  <div class="content-cell">
                    {{ row.followContent || '-' }}
                  </div>
                </template>
              </el-table-column>

              <el-table-column prop="followResult" label="跟进结果" min-width="150" show-overflow-tooltip>
                <template #default="{ row }">
                  {{ row.followResult || '-' }}
                </template>
              </el-table-column>

              <el-table-column prop="customerFeedback" label="客户反馈" min-width="150" show-overflow-tooltip>
                <template #default="{ row }">
                  {{ row.customerFeedback || '-' }}
                </template>
              </el-table-column>

              <el-table-column prop="followerId" label="跟进人" width="140">
                <template #default="{ row }">
                  <div class="follower-cell">
                    <el-avatar :size="24" class="follower-avatar">
                      {{ getFollowerName(row.followerId).charAt(0) }}
                    </el-avatar>
                    <span>{{ getFollowerName(row.followerId) }}</span>
                  </div>
                </template>
              </el-table-column>

              <el-table-column prop="nextFollowDate" label="跟进时间" width="160" sortable>
                <template #default="{ row }">
                  <div v-if="row.nextFollowDate" class="next-follow-cell">
                    <el-tag
                      :type="getNextFollowTagType(row.nextFollowDate)"
                      size="small"
                    >
                      {{ formatTime(row.nextFollowDate) }}
                    </el-tag>
                  </div>
                  <span v-else class="text-gray-400">-</span>
                </template>
              </el-table-column>

              <el-table-column label="操作" width="100" fixed="right">
                <template #default="{ row }">
                  <el-button
                    type="primary"
                    link
                    size="small"
                    @click="editFollowUp(row)"
                  >
                    编辑
                  </el-button>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </div>
      </div>

      <!-- 添加跟进表单 -->
      <el-drawer
        v-model="showAddForm"
        :title="isEdit ? '编辑跟进记录' : '添加跟进记录'"
        direction="rtl"
        size="450px"
        class="follow-drawer"
      >
        <el-form
          ref="formRef"
          :model="followForm"
          :rules="rules"
          label-width="100px"
          class="follow-form"
        >
          <el-form-item label="跟进类型" prop="followType">
            <el-select
              v-model="followForm.followType"
              placeholder="请选择跟进类型"
              style="width: 100%"
              size="large"
            >
              <el-option
                v-for="option in followTypeOptions"
                :key="option.value"
                :label="option.label"
                :value="option.value"
              />
            </el-select>
          </el-form-item>

          <el-form-item label="跟进内容" prop="followContent">
            <el-input
              v-model="followForm.followContent"
              type="textarea"
              :rows="4"
              placeholder="请详细描述本次跟进的具体内容..."
              maxlength="500"
              show-word-limit
              size="large"
            />
          </el-form-item>

          <el-form-item label="跟进结果">
            <el-input
              v-model="followForm.followResult"
              type="textarea"
              :rows="3"
              placeholder="请输入本次跟进的结果和成效..."
              maxlength="300"
              show-word-limit
              size="large"
            />
          </el-form-item>

          <el-form-item label="客户反馈">
            <el-input
              v-model="followForm.customerFeedback"
              type="textarea"
              :rows="3"
              placeholder="请记录客户的反馈和意见..."
              maxlength="300"
              show-word-limit
              size="large"
            />
          </el-form-item>

          <el-form-item label="跟进人" prop="followerId">
            <el-tree-select
              v-model="followForm.followerId"
              :data="userOptions"
              :props="{
                children: 'children',
                label: 'username',
                value: 'id',
                disabled: (data) => data.children && data.children.length > 0
              }"
              placeholder="请选择跟进人"
              style="width: 100%"
              filterable
              clearable
              size="large"
              check-strictly
              :render-after-expand="false"
              node-key="id"
            >
              <template #default="{ node, data }">
                <div class="user-option" :class="{ 'is-disabled': data.children && data.children.length > 0 }">
                  <el-avatar :size="20">{{ data.username?.charAt(0) || data.name?.charAt(0) }}</el-avatar>
                  <span class="user-name">{{ data.username }}</span>
                  <span v-if="data.children && data.children.length > 0" class="parent-tag"></span>
                </div>
              </template>
            </el-tree-select>
          </el-form-item>

          <el-form-item label="跟进时间" prop="nextFollowDate">
            <el-date-picker
              v-model="followForm.nextFollowDate"
              type="datetime"
              placeholder="选择跟进时间"
              format="YYYY-MM-DD HH:mm:ss"
              value-format="YYYY-MM-DD HH:mm:ss"
              style="width: 100%"
              size="large"
              :disabled-date="disabledDate"
            />
          </el-form-item>
        </el-form>

        <template #footer>
          <div class="drawer-footer">
            <el-button size="large" @click="cancelForm">取消</el-button>
            <el-button
              type="primary"
              size="large"
              @click="handleSaveFollowUp"
              :loading="saving"
            >
              {{ isEdit ? '更新' : '保存' }}
            </el-button>
          </div>
        </template>
      </el-drawer>
    </div>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, watch, onMounted, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Clock } from '@element-plus/icons-vue'
import {
  getFollowUpPage,
  addFollowUp,
  putFollowUp,
  delFollowUp,
  getFollowTypeDict,
  getUserList,
  type FollowUpVO,
  type DictDataVO,
  type UserVO,
  type ContactVO
} from '@/api/crm/followup'

interface Props {
  visible: boolean
  opportunityId: string
  opportunityName: string
}

const props = defineProps<Props>()
const emit = defineEmits(['update:visible'])

const visibleShow = ref(false)
const loading = ref(false)
const saving = ref(false)
const showAddForm = ref(false)
const followUpList = ref<FollowUpVO[]>([])
const followTypeOptions = ref<DictDataVO[]>([])
const userOptions = ref<UserVO[]>([])
const contactOptions = ref<ContactVO[]>([])
const formRef = ref()

const followForm = reactive<FollowUpVO>({
  opportunityId: '',
  followContent: '',
  followType: '',
  followResult: '',
  followerId: '',
  customerFeedback: '',
  nextFollowDate: '',
  contactPerson: ''
})

const rules = {
  followType: [{ required: true, message: '请选择跟进类型', trigger: 'change' }],
  followContent: [{ required: true, message: '请输入跟进内容', trigger: 'blur' }],
  followerId: [{ required: true, message: '请选择跟进人', trigger: 'change' }],
  nextFollowDate: [{ required: true, message: '请选择下次跟进时间', trigger: 'change' }]
}

// 组件挂载时加载字典数据、用户数据和联系人数据
onMounted(() => {
  loadFollowTypeDict()
  loadUserList()
})

watch(() => props.visible, (val) => {
  visibleShow.value = val
  if (val) {
    loadFollowUpList()
  }
})

watch(visibleShow, (val) => {
  emit('update:visible', val)
})

// 加载跟进方式字典数据
const loadFollowTypeDict = async () => {
  try {
    const response = await getFollowTypeDict()
    followTypeOptions.value = response.data || []
  } catch (error) {
    console.error('加载跟进方式字典失败:', error)
  }
}

// 加载跟进记录列表
const loadFollowUpList = async () => {
  loading.value = true
  try {
    const response = await getFollowUpPage({
      opportunityId: props.opportunityId
    })
    // 适配新的数据结构，直接使用data数组
    followUpList.value = response.data || []
    console.log('跟进记录数据:', followUpList.value)
  } catch (error) {
    console.error('加载跟进记录失败:', error)
    ElMessage.error('加载跟进记录失败')
  } finally {
    loading.value = false
  }
}

const isEdit = ref(false)
const editingId = ref('')

// 计算属性：格式化的跟进记录列表
const formattedFollowUpList = computed(() => {
  return followUpList.value.map(item => ({
    ...item,
    formattedCreateTime: formatTime(item.createTime),
    formattedNextFollowDate: item.nextFollowDate ? formatTime(item.nextFollowDate) : null,
    followerName: getFollowerName(item.followerId)
  }))
})

// 禁用过去的日期
const disabledDate = (time: Date) => {
  // 允许选择今天以前的日期，但不能超过一年前
  const oneYearAgo = new Date()
  oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1)
  return time.getTime() < oneYearAgo.getTime()
}

// 获取下次跟进时间的标签类型
const getNextFollowTagType = (nextFollowDate: string) => {
  if (!nextFollowDate) return 'info'

  const now = new Date()
  const followDate = new Date(nextFollowDate)
  const diffDays = Math.ceil((followDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))

  if (diffDays < 0) return 'danger' // 已过期
  if (diffDays <= 1) return 'warning' // 今天或明天
  if (diffDays <= 3) return 'primary' // 3天内
  return 'success' // 3天后
}

// 编辑跟进记录
const editFollowUp = (row: FollowUpVO) => {
  isEdit.value = true
  editingId.value = row.id || ''
  Object.assign(followForm, row)
  showAddForm.value = true
}

// 取消表单
const cancelForm = () => {
  showAddForm.value = false
  isEdit.value = false
  editingId.value = ''
  resetForm()
}

// 优化的保存方法
const handleSaveFollowUp = async () => {
  if (!formRef.value) return

  try {
    await formRef.value.validate()
    saving.value = true

    followForm.opportunityId = props.opportunityId

    if (isEdit.value) {
      await putFollowUp({ ...followForm, id: editingId.value })
      ElMessage.success('跟进记录更新成功')
    } else {
      await addFollowUp(followForm)
      ElMessage.success('跟进记录添加成功')
    }

    cancelForm()
    await loadFollowUpList()
  } catch (error) {
    console.error('保存跟进记录失败:', error)
    ElMessage.error('保存跟进记录失败')
  } finally {
    saving.value = false
  }
}

// 删除跟进记录
const handleDeleteFollowUp = async (row: FollowUpVO) => {
  try {
    await ElMessageBox.confirm(
      '确定要删除这条跟进记录吗？删除后无法恢复。',
      '删除确认',
      {
        confirmButtonText: '确定删除',
        cancelButtonText: '取消',
        type: 'warning',
      }
    )

    await delFollowUp(row.id!)
    ElMessage.success('删除成功')
    await loadFollowUpList()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('删除失败:', error)
      ElMessage.error('删除失败')
    }
  }
}

// 优化的时间格式化函数（合并两个重复的函数）
const formatTime = (time: string) => {
  if (!time) return ''

  const date = new Date(time)
  const now = new Date()
  const diffTime = now.getTime() - date.getTime()
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))

  if (diffDays === 0) {
    return `今天 ${date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}`
  } else if (diffDays === 1) {
    return `昨天 ${date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}`
  } else if (diffDays < 7) {
    return `${diffDays}天前`
  } else {
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  }
}

// 重置表单
const resetForm = () => {
  Object.assign(followForm, {
    opportunityId: '',
    followContent: '',
    followType: '',
    followResult: '',
    customerFeedback: '',
    nextFollowDate: '',
    contactPerson: '',
    followerId: '' // 确保跟进人字段也被重置
  })
  formRef.value?.resetFields()
}

// 关闭弹框
const cancel = () => {
  visibleShow.value = false
  showAddForm.value = false
  resetForm()
}

// 获取跟进方式文本
const getFollowTypeText = (followType: string) => {
  const option = followTypeOptions.value.find(item => item.value === followType)
  return option ? option.label : followType
}

// 获取跟进方式标签类型（基于字典数据动态获取）
const getMethodTagType = (followType: string) => {
  const option = followTypeOptions.value.find(item => item.value === followType)

  // 如果字典数据中有 tagType 或 type 字段，使用该字段
  if (option && option.tagType) {
    return option.tagType
  }

  // 如果字典数据中有 type 字段，使用该字段
  if (option && option.type) {
    return option.type
  }

  // 默认返回 info 类型
  return 'info'
}

// 加载用户列表数据
const loadUserList = async () => {
  try {
    const response = await getUserList()
    // 保持树形结构，不再扁平化
    userOptions.value = response.data || []
  } catch (error) {
    console.error('加载用户列表失败:', error)
  }
}

// 扁平化用户数据（处理嵌套的children）
const flattenUsers = (users: UserVO[]): UserVO[] => {
  const result: UserVO[] = []

  const flatten = (userList: UserVO[]) => {
    userList.forEach(user => {
      result.push({
        id: user.id,
        parentId: user.parentId,
        username: user.username,
        name: user.name,
        phone: user.phone,
        email: user.email,
        organId: user.organId,
        organName: user.organName,
        lockFlag: user.lockFlag,
        createTime: user.createTime,
        updateTime: user.updateTime
      })

      if (user.children && user.children.length > 0) {
        flatten(user.children)
      }
    })
  }

  flatten(users)
  return result
}

// 递归查找用户（用于显示）
const findUserById = (users: UserVO[], userId: string): UserVO | null => {
  for (const user of users) {
    if (user.id === userId) {
      return user
    }
    if (user.children && user.children.length > 0) {
      const found = findUserById(user.children, userId)
      if (found) return found
    }
  }
  return null
}

// 获取跟进人姓名（用于显示）
const getFollowerName = (followerId: string) => {
  const user = findUserById(userOptions.value, followerId)
  console.log('getFollowerName',user)
  return user ? `${user.username}` : followerId
}
</script>

<style scoped>
.follow-dialog {
  .el-dialog__body {
    padding: 20px;
  }
}

/* 用户选项样式 */
.user-option {
  display: flex;
  align-items: center;
  gap: 8px;

  &.is-disabled {
    color: #c0c4cc;
    cursor: not-allowed;
  }

  .user-name {
    font-weight: 500;
  }

  .user-real-name {
    color: #909399;
    font-size: 12px;
  }

  .parent-tag {
    color: #909399;
    font-size: 11px;
    font-style: italic;
  }
}

/* 容器高度设置 */
.follow-up-container {
  height: 650px;
}

/* 响应式宽度设置 */
@media (max-width: 1200px) {
  .follow-dialog {
    width: 95% !important;
  }
}

.follow-up-list {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding: 16px 20px;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  border-radius: 8px;
  border: 1px solid #e4e7ed;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-left h3 {
  margin: 0;
  color: #303133;
  font-size: 18px;
  font-weight: 600;
}

.header-right {
  display: flex;
  gap: 8px;
}

.list-content {
  flex: 1;
  overflow: hidden;
}

.empty-state {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 400px;
}

.table-container {
  height: 100%;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.follow-table {
  .time-cell {
    display: flex;
    align-items: center;
    gap: 6px;

    .el-icon {
      color: #909399;
    }
  }

  .content-cell {
    line-height: 1.5;
    word-break: break-word;
  }

  .follower-cell {
    display: flex;
    align-items: center;
    gap: 8px;

    .follower-avatar {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      font-size: 12px;
      font-weight: 500;
    }
  }

  .next-follow-cell {
    .el-tag {
      font-size: 11px;
    }
  }
}

.follow-drawer {
  .el-drawer__header {
    padding: 20px;
    border-bottom: 1px solid #e4e7ed;
    margin-bottom: 0;
  }

  .el-drawer__body {
    padding: 20px;
  }
}

.follow-form {
  .el-form-item {
    margin-bottom: 24px;
  }

  .el-form-item__label {
    font-weight: 600;
    color: #303133;
  }

  .user-option {
    display: flex;
    align-items: center;
    gap: 8px;

    .user-name {
      font-weight: 500;
    }

    .user-real-name {
      color: #909399;
      font-size: 12px;
    }
  }
}

.drawer-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 20px;
  border-top: 1px solid #e4e7ed;
  background: #fafafa;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .follow-dialog {
    width: 95% !important;
  }

  .follow-drawer {
    width: 400px !important;
  }
}

/* 深色模式适配 */
.dark {
  .list-header {
    background: linear-gradient(135deg, #2d3748 0%, #4a5568 100%);
    border-color: #4a5568;
  }

  .header-left h3 {
    color: #e2e8f0;
  }

  .drawer-footer {
    background: #2d3748;
    border-color: #4a5568;
  }
}
</style>
