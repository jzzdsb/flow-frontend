<template>
  <div class="table-container">
    <el-table 
      :data="dataSource" 
      :style="{ width: '100%' }" 
      :header-cell-style="headerCellStyle" 
      :row-style="rowStyle"
    >
      <!-- 列定义 -->
      <el-table-column 
        v-for="(column, index) in processedColumns" 
        :key="index" 
        :prop="column.prop"
        :label="column.label" 
        :width="column.width" 
        :align="column.align || 'center'"
        :sortable="column.sortable || false"
      >
        <template #default="{ row }">
          <!-- 溢出提示 -->
          <el-tooltip 
            v-if="column.showTooltip || column.width" 
            :content="row[column.prop]" 
            placement="top"
          >
            <span class="ellipsis-text">
              {{ row[column.prop] }}
            </span>
          </el-tooltip>
          <span v-else>
            {{ row[column.prop] }}
          </span>
        </template>
      </el-table-column>

      <!-- 操作列插槽 -->
      <slot name="actions" />
    </el-table>
  </div>
</template>

<script lang="ts" setup>
import { defineProps, computed } from 'vue';

// 列配置接口
interface ColumnConfig {
  prop: string;          // 数据字段
  label: string;         // 列标题
  width?: number | string; // 列宽（可选）
  align?: 'left' | 'center' | 'right'; // 对齐方式
  sortable?: boolean;    // 是否可排序
  showTooltip?: boolean; // 是否显示溢出提示
}

// 组件props接口
interface DynamicTableProps {
  columns: ColumnConfig[]; // 列配置数组
  dataSource: any[];       // 表格数据
}

// 定义props
const props = defineProps<DynamicTableProps>();

// 处理列配置（自动计算宽度）
const processedColumns = computed(() => {
  return props.columns.map(column => ({
    ...column,
    // 默认启用溢出提示
    showTooltip: column.showTooltip ?? true,
    // 自动计算宽度逻辑（可根据实际需求调整）
    width: column.width || undefined // 未设置宽度时保持undefined实现自适应
  }));
});

// 表头单元格样式
const headerCellStyle = {
  backgroundColor: '#f4f5f9',
  height: '48px',
  color: '#333',
  fontWeight: '600'
};

// 内容行样式
const rowStyle = {
  height: '44px'
};
</script>

<style scoped>
.ellipsis-text {
  display: inline-block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.table-container {
  /* padding: 20px; */
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}
 
/* 调整表头边框颜色 */
.el-table__header th {
  border-bottom: 1px solid #ebedf0;
}
 
/* 调整内容行悬停效果 */
.el-table__row:hover {
  background-color: #f8f9fa;
}
 
/* 调整排序图标位置 */
.el-table__header .cell .caret-wrapper {
  margin-left: 8px;
}
</style>