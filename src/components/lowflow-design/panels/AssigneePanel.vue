<script setup lang="ts">
import type { AssigneeNode } from "../nodes/type";
import type { Field } from "../components/Render/type";
import { getUserList, getRoleList } from "@/api/upms/workflow";
import { ref } from "vue";
defineProps<{
  activeData: AssigneeNode;
  fields: Field[];
  type: "审批" | "抄送" | "办理" | "通知";
}>();

const userData = ref([]);
function getUsersTree() {
  getUserList().then(({ data }) => {
    userData.value = data;
  });
}
getUsersTree();
const roleOptions = ref([]);
function getRoles() {
  getRoleList({}).then(({ data }) => {
    roleOptions.value = data;
  });
}
getRoles();
</script>

<template>
  <el-form label-position="top" label-width="90px">
    <el-form-item prop="assigneeType" :label="`${type}对象`">
      <el-radio-group v-model="activeData.assigneeType">
        <el-row>
          <el-col :span="8">
            <el-radio value="user">指定人员</el-radio>
          </el-col>
          <el-col :span="8">
            <el-radio value="role">指定角色</el-radio>
          </el-col>
          <el-col :span="8">
            <el-radio value="choice">发起人自选</el-radio>
          </el-col>
          <el-col :span="8">
            <el-radio value="self">发起人自己</el-radio>
          </el-col>
          <el-col :span="8">
            <el-radio value="leader">直属上级</el-radio>
          </el-col>
          <el-col :span="8">
            <el-radio value="orgLeader">组织主管</el-radio>
          </el-col>
          <el-col :span="8">
            <el-radio value="formUser">表单内人员</el-radio>
          </el-col>
          <el-col :span="8">
            <el-radio value="formRole">表单内角色</el-radio>
          </el-col>
          <slot />
        </el-row>
      </el-radio-group>
    </el-form-item>
    <el-form-item
      v-if="activeData.assigneeType === 'user'"
      prop="users"
      label="指定人员"
    >
      <el-tree-select
        v-model="activeData.users"
        :data="userData"
        multiple
        :render-after-expand="false"
        :props="{
          value: 'id',
          label: 'username',
          children: 'children'
        }"
        style="min-width: 400px"
      />
    </el-form-item>
    <el-form-item
      v-if="activeData.assigneeType === 'choice'"
      prop="choice"
      label="发起人自选择"
    >
      <el-radio-group v-model="activeData.choice">
        <el-radio-button :value="false">单选</el-radio-button>
        <el-radio-button :value="true">多选</el-radio-button>
      </el-radio-group>
    </el-form-item>
    <el-form-item
      v-if="activeData.assigneeType === 'leader'"
      prop="leader"
      label="多级上级"
    >
      <el-select
        v-model="activeData.leader"
        style="width: 220px"
        placeholder="请选择多级上级"
      >
        <el-option label="直属上级" :value="1" />
        <el-option label="2级上级" :value="2" />
        <el-option label="3级上级" :value="3" />
        <el-option label="4级上级" :value="4" />
        <el-option label="5级上级" :value="5" />
        <el-option label="6级上级" :value="6" />
        <el-option label="7级上级" :value="7" />
        <el-option label="8级上级" :value="8" />
        <el-option label="9级上级" :value="9" />
        <el-option label="10级上级" :value="10" />
        <el-option label="11级上级" :value="11" />
      </el-select>
    </el-form-item>
    <el-form-item
      v-if="activeData.assigneeType === 'orgLeader'"
      prop="orgLeader"
      label="组织主管"
    >
      <el-select
        v-model="activeData.orgLeader"
        style="width: 220px"
        placeholder="请选择组织主管"
      >
        <el-option label="直属主管" :value="1" />
        <el-option label="2级主管" :value="2" />
        <el-option label="3级主管" :value="3" />
        <el-option label="4级主管" :value="4" />
        <el-option label="5级主管" :value="5" />
        <el-option label="6级主管" :value="6" />
        <el-option label="7级主管" :value="7" />
        <el-option label="8级主管" :value="8" />
        <el-option label="9级主管" :value="9" />
        <el-option label="10级主管" :value="10" />
        <el-option label="11级主管" :value="11" />
      </el-select>
    </el-form-item>
    <el-form-item
      v-if="activeData.assigneeType === 'role'"
      prop="roles"
      label="指定角色"
    >
      <el-select
        v-model="activeData.roles"
        multiple
        :options="roleOptions"
        :props="{
          value: 'id',
          label: 'roleName'
        }"
        style="width: 220px"
        placeholder="请选择角色"
      />
    </el-form-item>
    <el-form-item
      v-if="activeData.assigneeType === 'formUser'"
      prop="formUser"
      label="表单内人员"
    >
      <el-select
        v-model="activeData.formUser"
        placeholder="选择表单内人员"
        style="width: 220px"
      >
        <el-option
          v-for="item in fields.filter(e => e.name === 'UserSelector')"
          :key="item.id"
          :label="item.label"
          :value="item.id"
        />
      </el-select>
    </el-form-item>
    <el-form-item
      v-if="activeData.assigneeType === 'formRole'"
      prop="formRole"
      label="表单内角色"
    >
      <el-select
        v-model="activeData.formRole"
        placeholder="选择表单内角色"
        style="width: 220px"
      >
        <el-option
          v-for="item in fields.filter(e => e.name === 'RoleSelector')"
          :key="item.id"
          :label="item.label"
          :value="item.id"
        />
      </el-select>
    </el-form-item>
  </el-form>
</template>

<style scoped lang="scss"></style>
