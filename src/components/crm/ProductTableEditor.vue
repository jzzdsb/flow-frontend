<template>
  <div class="product-table-editor">
    <!-- 添加产品按钮和总售价统计 -->
    <div
      class="header-section"
      style="
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 12px;
      "
    >
      <el-button
        type="primary"
        size="small"
        :disabled="disabled"
        @click="addProductRow"
      >
        <el-icon>
          <Plus />
        </el-icon>
        添加产品
      </el-button>

      <!-- 产品总售价统计 -->
      <div
        class="total-price-info"
        style="display: flex; align-items: center; gap: 16px"
      >
        <el-tag type="info" size="small">
          产品总数：{{ totalQuantity }}
        </el-tag>
        <el-tag type="success" size="small">
          总售价：{{ totalSalePrice.toFixed(2) }}万
        </el-tag>
      </div>
    </div>

    <!-- 产品表格 - 始终显示表格结构 -->
    <el-table
      :data="productRows"
      border
      stripe
      size="small"
      style="width: 100%"
      empty-text="暂无产品数据，请点击上方按钮添加"
    >
      <el-table-column label="产品名称" min-width="200">
        <template #default="{ row, $index }">
          <el-select
            v-model="row.productId"
            placeholder="请选择产品"
            :disabled="disabled"
            style="width: 100%"
            size="small"
            clearable
            @change="value => handleProductSelect(value, $index)"
          >
            <el-option
              v-for="product in allProductOptions"
              :key="product.id"
              :label="product.productName"
              :value="product.id"
            >
              <span>{{ product.productCode }} - {{ product.productName }}</span>
            </el-option>
          </el-select>
        </template>
      </el-table-column>

      <el-table-column prop="productCode" label="产品编码" width="120" />
      <!-- 修改产品类型列，使用自定义模板显示字典label -->
      <el-table-column label="产品类型" width="120">
        <template #default="{ row }">
          {{ getProductTypeLabel(row.productType) }}
        </template>
      </el-table-column>

      <el-table-column label="数量" width="100">
        <template #default="{ row }">
          <el-input-number
            v-model="row.quantity"
            :min="0"
            :precision="0"
            :disabled="disabled"
            size="small"
            style="width: 100%"
            @change="updateProductData"
          />
        </template>
      </el-table-column>

      <el-table-column label="价格(万)" width="120">
        <template #default="{ row }">
          <el-input-number
            v-model="row.price"
            :min="0"
            :precision="2"
            :step="0.01"
            :disabled="disabled"
            size="small"
            style="width: 100%"
            @change="updateProductData"
          />
        </template>
      </el-table-column>
      <el-table-column v-if="!disabled" label="操作" width="80" fixed="right">
        <template #default="{ $index }">
          <el-button
            type="danger"
            size="small"
            text
            @click="removeProductRow($index)"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, nextTick, computed } from "vue";
import { Plus } from "@element-plus/icons-vue";
import {
  getList as getProductList,
  type ObjVO as ProductVO
} from "@/api/crm/productinfo";
import { ElMessage } from "element-plus";
import { debounce } from "lodash-es";
import { http } from "@/utils/http"; // 添加http工具导入

interface Props {
  modelValue?: any[];
  disabled?: boolean;
}

interface Emits {
  (e: "update:modelValue", value: any[]): void;
  (e: "change", value: any[]): void;
  (e: "update:productDetails", value: any[]): void;
}

interface ProductRow {
  id?: string;
  productId?: string;
  productCode?: string;
  productName?: string;
  productType?: string;
  quantity?: number;
  price?: number;
  loading?: boolean;
  productOptions?: ProductVO[];
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: () => [],
  disabled: false
});

const emit = defineEmits<Emits>();

// 产品行数据
const productRows = ref<ProductRow[]>([]);

// 全局产品选项
const allProductOptions = ref<ProductVO[]>([]);

// 加载所有产品数据
const loadAllProducts = async () => {
  try {
    const response = await getProductList({});

    // 修复：直接使用 response，因为接口返回的就是数组
    if (Array.isArray(response.data)) {
      allProductOptions.value = response.data;
    }
  } catch (error) {
    console.error("加载产品数据失败:", error);
    ElMessage.error("加载产品数据失败");
  }
};

// 添加产品行
const addProductRow = () => {
  if (props.disabled) {
    return;
  }

  const newRow: ProductRow = {
    id: `temp_${Date.now()}`,
    productId: "",
    productCode: "",
    productName: "",
    productType: "",
    quantity: 1,
    price: 0,
    loading: false,
    productOptions: allProductOptions.value // 使用全局产品选项
  };

  productRows.value.push(newRow);
};

// 移除搜索产品函数，因为不再需要
// const searchProducts = ...

// 处理产品选择
const handleProductSelect = (productId: string, rowIndex: number) => {
  const row = productRows.value[rowIndex];

  // 如果取消选择（productId为空或null）
  if (!productId) {
    // 清除所有产品相关数据
    row.productId = "";
    row.productCode = "";
    row.productName = "";
    row.productType = "";
    row.price = 0;
    updateProductData();
    return;
  }

  // 选择产品时的处理
  const selectedProduct = allProductOptions.value.find(p => p.id === productId);

  if (selectedProduct) {
    // 根据接口返回的数据结构填充产品信息
    row.productId = selectedProduct.id;
    row.productCode = selectedProduct.productCode || "";
    row.productName = selectedProduct.productName || "";
    row.productType = selectedProduct.productType || "";

    // 价格字段处理 - 确保数值类型正确
    // 根据接口定义：standardPrice、costPrice、minPrice 都是 number 类型

    const standardPrice = selectedProduct.standardPrice || 0;
    const costPriceValue = selectedProduct.costPrice || 0;
    const minPriceValue = selectedProduct.minPrice || 0;

    row.price = Number(standardPrice.toFixed(4));
  }

  updateProductData();
};

// 移除产品行
const removeProductRow = (index: number) => {
  if (props.disabled) return;

  productRows.value.splice(index, 1);
  updateProductData();
};

// 搜索产品
const searchProducts = debounce(async (query: string, rowIndex: number) => {
  if (!query || query.length < 2) {
    productRows.value[rowIndex].productOptions = [];
    return;
  }

  try {
    productRows.value[rowIndex].loading = true;

    // 调用产品列表接口
    const response = await getProductList({
      productName: query // 根据产品名称搜索
    });

    // 根据您提供的接口结构，/list 接口直接返回数组
    if (response.data && Array.isArray(response.data)) {
      productRows.value[rowIndex].productOptions = response.data;
    }
  } catch (error) {
    console.error("搜索产品失败:", error);
    ElMessage.error("搜索产品失败");
  } finally {
    productRows.value[rowIndex].loading = false;
  }
}, 300);

// 更新产品数据
// 添加一个标志位防止循环更新
const isInternalUpdate = ref(false);

// 修改updateProductData函数
const updateProductData = () => {
  const validRows = productRows.value.filter(row => row.productId);
  console.log("更新产品数据:", validRows);

  const productIds = validRows.map(row => row.productId);
  const productDetails = validRows.map(row => ({
    productId: row.productId,
    productCode: row.productCode,
    productName: row.productName,
    productType: row.productType,
    quantity: row.quantity || 1,
    price: row.price || 0,

    totalAmount: (row.quantity || 1) * (row.price || 0),
    profit: (row.price || 0) * (row.quantity || 1)
  }));

  // 设置内部更新标志
  isInternalUpdate.value = true;

  emit("update:modelValue", productDetails);
  emit("change", productIds);
  emit("update:productDetails", productDetails);

  // 重置标志
  nextTick(() => {
    isInternalUpdate.value = false;
  });
};

// 修改watch监听器
watch(
  () => props.modelValue,
  newValue => {
    // 如果是内部更新触发的，跳过处理
    if (isInternalUpdate.value) {
      return;
    }

    console.log("接收到新的modelValue:", newValue);
    if (newValue && Array.isArray(newValue) && newValue.length > 0) {
      // 直接处理产品详情数组
      productRows.value = newValue.map((item, index) => {
        // 为每行创建包含当前选中产品的选项列表
        const currentProductOptions = [...allProductOptions.value];

        // 确保当前选中的产品在选项列表中
        const currentProduct = allProductOptions.value.find(
          p => p.id === item.productId
        );
        if (
          currentProduct &&
          !currentProductOptions.some(p => p.id === item.productId)
        ) {
          currentProductOptions.unshift(currentProduct);
        }

        return {
          id: item.id || `detail_${item.productId}_${index}`,
          productId: item.productId,
          productCode: item.productCode || "",
          productName: item.productName || "",
          productType: item.productType || "",
          quantity: item.quantity || 1,
          price: Number((item.price || 0).toFixed(4)),
          loading: false,
          productOptions: currentProductOptions // 关键修改：确保每行都有正确的产品选项
        };
      });
    } else {
      productRows.value = [];
    }
  },
  { immediate: true, deep: true }
);

// 添加组件挂载时的数据加载
onMounted(() => {
  loadAllProducts();
  loadProductTypeDictData(); // 加载产品类型字典数据
});

// 计算总数量
const totalQuantity = computed(() => {
  return productRows.value.reduce((total, row) => {
    return total + (row.quantity || 0);
  }, 0);
});

// 计算总售价
const totalSalePrice = computed(() => {
  return productRows.value.reduce((total, row) => {
    const quantity = row.quantity || 0;
    const salePrice = row.price || 0;
    return total + quantity * salePrice;
  }, 0);
});

// 产品类型字典数据
const productTypeDictOptions = ref<Array<{ label: string; value: string }>>([]);

// 加载产品类型字典数据
const loadProductTypeDictData = async () => {
  try {
    const response = await http.request("get", "/upms/dict/type/product_type");
    if (response.data && Array.isArray(response.data)) {
      productTypeDictOptions.value = response.data.map(item => ({
        label: item.label,
        value: item.value
      }));
    }
  } catch (error) {
    console.error("加载产品类型字典数据失败:", error);
  }
};

// 获取产品类型的label显示
const getProductTypeLabel = (value: string) => {
  if (!value) return "";
  const dictItem = productTypeDictOptions.value.find(
    item => item.value === value
  );
  return dictItem ? dictItem.label : value;
};
</script>

<style scoped>
.product-table-editor {
  width: 100%;
  padding: 16px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  background-color: #fff;
}

:deep(.el-input-number) {
  width: 100%;
}

:deep(.el-input-number .el-input__inner) {
  text-align: left;
}
</style>
