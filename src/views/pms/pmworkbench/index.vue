<template>
  <div>
    <basic-container>
      <el-row :gutter="10">
        <!-- 右侧 -->
        <el-col :span="16">
          <!-- 顶部统计 -->
          <ProjectCount />
          <!-- 待办任务 -->
          <TodoTask />
          <!-- 项目列表 -->
          <ProjectList />
          <!-- 统计分析 -->
          <ProjectAnalysis />
        </el-col>
        <!-- 左侧 -->
        <el-col :span="8">
          <!-- 快速开始/便捷导航 -->
          <QuickNavigation />
          <!-- 风险预警 -->
          <RiskWarning />
          <!--通知公告-->
          <ProjectNotice />
        </el-col>
      </el-row>
    </basic-container>
  </div>
</template>

<script lang="ts" setup>
import ProjectCount from "./components/project-count.vue";
import TodoTask from "./components/todo-task.vue";
import ProjectList from "./components/project-list.vue";
import ProjectAnalysis from "./components/project-analysis.vue";
import QuickNavigation from "./components/quick-navigation.vue";
import RiskWarning from "./components/risk-warning.vue";
import ProjectNotice from "./components/project-notice.vue";
</script>

<style lang="scss" scoped></style>
