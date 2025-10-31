<script setup lang="ts">
// noinspection TypeScriptCheckImport
import { cloneDeep } from "@pureadmin/utils";
import { IconJson } from "@/components/re-icon/data";
import { ref, computed, CSSProperties, toRef, watch } from "vue";
type ParameterCSSProperties = (item?: string) => CSSProperties | undefined;
// @ts-ignore
defineOptions({
  name: "IconSelect"
});

const props = defineProps({
  modelValue: {
    require: false,
    type: String
  },
  disabled: {
    require: false,
    default: true,
    type: Boolean
  }
});
const emit = defineEmits<{ (e: "update:modelValue", v: string) }>();

const visible = ref(false);
const inputValue = toRef(props, "modelValue");
const iconList = ref(IconJson);
const icon = ref("add-location");
// 自定义icon前缀，以下划线 _ 区分
const iconPre = ref("jl_");
const currentActiveType = ref(iconPre);
// 深拷贝图标数据，前端做搜索
const copyIconList = cloneDeep(iconList.value);

const pageSize = ref(96);
const currentPage = ref(1);

// 搜索条件
const filterValue = ref("");

const tabsList = [
  {
    label: "JooLun",
    name: "jl_"
  },
  {
    label: "Element Plus",
    name: "ep:"
  },
  {
    label: "Font Awesome 4",
    name: "fa:"
  },
  {
    label: "Font Awesome 5 Solid",
    name: "fa-solid:"
  }
];

const pageList = computed(() => {
  if (currentPage.value === 1) {
    //joolun
    return copyIconList[currentActiveType.value]
      .filter(v => v.includes(filterValue.value))
      .slice(currentPage.value - 1, pageSize.value);
  } else {
    return copyIconList[currentActiveType.value]
      .filter(v => v.includes(filterValue.value))
      .slice(
        pageSize.value * (currentPage.value - 1),
        pageSize.value * (currentPage.value - 1) + pageSize.value
      );
  }
});

const iconItemStyle = computed((): ParameterCSSProperties => {
  return item => {
    if (inputValue.value === currentActiveType.value + item) {
      return {
        borderColor: "var(--el-color-primary)",
        color: "var(--el-color-primary)"
      };
    }
  };
});

function handleClick({ props }) {
  currentPage.value = 1;
  currentActiveType.value = props.name;
  emit(
    "update:modelValue",
    currentActiveType.value + iconList.value[currentActiveType.value][0]
  );
  icon.value = iconList.value[currentActiveType.value][0];
}

function onChangeIcon(item) {
  icon.value = item;
  emit("update:modelValue", currentActiveType.value + item);
  visible.value = false;
}

function onCurrentChange(page) {
  currentPage.value = page;
}

watch(
  () => {
    return props.modelValue;
  },
  () => {
    if (props.modelValue) {
      if (props.modelValue.indexOf("_") != -1) {
        currentActiveType.value = props.modelValue.substring(
          0,
          props.modelValue.indexOf("_") + 1
        );
        icon.value = props.modelValue.substring(
          props.modelValue.indexOf("_") + 1
        );
      } else {
        currentActiveType.value = props.modelValue.substring(
          0,
          props.modelValue.indexOf(":") + 1
        );
        icon.value = props.modelValue.substring(
          props.modelValue.indexOf(":") + 1
        );
      }
    } else {
      icon.value = "";
    }
  }
);
watch(
  () => {
    return filterValue.value;
  },
  () => {
    currentPage.value = 1;
  }
);
watch(
  () => {
    return props.disabled;
  },
  () => {
    if (props.disabled) {
      visible.value = false;
    }
  }
);
const onClear = () => {
  emit("update:modelValue", "");
};
const showVisible = () => {
  if (!props.disabled) {
    visible.value = true;
  }
};
</script>

<template>
  <div class="selector">
    <el-input
      v-model="inputValue"
      :disabled="disabled"
      clearable
      @clear="onClear"
    >
      <template #prepend>
        <div class="flex justify-center items-center">
          <FontIcon
            v-if="modelValue && modelValue.includes('_')"
            class="tabicon"
            :icon="modelValue"
          />
          <IconifyIconOnline v-else :icon="currentActiveType + icon" />
        </div>
      </template>
      <template #append>
        <el-popover
          :width="350"
          trigger="click"
          popper-class="pure-popper"
          :popper-options="{
            placement: 'auto'
          }"
          :visible="visible"
        >
          <template #reference>
            <div
              v-show="!disabled"
              class="w-[40px] h-[32px] cursor-pointer flex justify-center items-center"
              @click="showVisible"
            >
              <el-icon><Search /></el-icon>
            </div>
          </template>

          <el-input
            class="p-2"
            v-model="filterValue"
            placeholder="搜索图标"
            clearable
          />
          <el-divider border-style="dashed" />

          <el-tabs v-model="currentActiveType" @tab-click="handleClick">
            <el-tab-pane
              v-for="(pane, index) in tabsList"
              :key="index"
              :label="pane.label"
              :name="pane.name"
            >
              <el-divider class="tab-divider" border-style="dashed" />
              <el-scrollbar height="220px">
                <ul class="flex flex-wrap px-2 ml-2">
                  <li
                    v-for="(item, key) in pageList"
                    :key="key"
                    :title="item"
                    class="icon-item p-2 w-[1/10] cursor-pointer mr-2 mt-1 flex justify-center items-center border border-solid"
                    :style="iconItemStyle(item)"
                    @click="onChangeIcon(item)"
                  >
                    <FontIcon
                      v-if="pane.name.includes('_')"
                      :icon="currentActiveType + item"
                    />
                    <IconifyIconOnline
                      v-else
                      :icon="currentActiveType + item"
                    />
                  </li>
                </ul>
              </el-scrollbar>
            </el-tab-pane>
          </el-tabs>
          <el-divider border-style="dashed" />

          <el-pagination
            small
            :total="copyIconList[currentActiveType]?.length"
            :page-size="pageSize"
            :current-page="currentPage"
            background
            layout="prev, pager, next"
            class="flex items-center justify-center h-10"
            @current-change="onCurrentChange"
          />
        </el-popover>
      </template>
    </el-input>
  </div>
</template>

<style lang="scss" scoped>
.el-divider--horizontal {
  margin: 1px auto !important;
}

.tab-divider.el-divider--horizontal {
  margin: 0 !important;
}

.icon-item {
  &:hover {
    color: var(--el-color-primary);
    border-color: var(--el-color-primary);
    transition: all 0.4s;
    transform: scaleX(1.05);
  }
}

:deep(.el-tabs__nav-next) {
  font-size: 15px;
  line-height: 32px;
  box-shadow: -5px 0 5px -6px #ccc;
}

:deep(.el-tabs__nav-prev) {
  font-size: 15px;
  line-height: 32px;
  box-shadow: 5px 0 5px -6px #ccc;
}

:deep(.el-input-group__append) {
  padding: 0;
}

:deep(.el-tabs__item) {
  height: 30px;
  font-size: 12px;
  font-weight: normal;
  line-height: 30px;
}

:deep(.el-tabs__header),
:deep(.el-tabs__nav-wrap) {
  position: static;
  margin: 0;
}
</style>
