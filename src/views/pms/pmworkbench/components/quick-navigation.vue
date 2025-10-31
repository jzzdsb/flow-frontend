<template>
  <div>
    <el-card header="快速开始/便捷导航" shadow="never" header-class="font-bold">
      <el-row :gutter="20">
        <el-col v-for="item in 8" :key="item" :span="6">
          <div class="w-full h-30 flex flex-col justify-center items-center">
            <el-image :src="logo" class="w-10 h-10" />
            <span class="text-sm">项目立项</span>
          </div>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>
<script lang="ts" setup>
import logo from "@/assets/pms/logo.png";
</script>

<style scoped></style>
