<template>
    <el-tooltip popper-class="popper" v-bind="$attrs" :disabled="showTooltip || isEmptyValue" :placement="placement"
        :show-arrow="false">
        <template #content>
            <span v-if="content || displayText">{{ content || displayText }}</span>
            <span v-else>
                <slot></slot>
            </span>
        </template>
        <div class="text-ellipsis-multiple" :style="styleObj" @mouseenter.stop="onMouseEnter"
            :id="!showTooltip ? 'text' : ''">
            <slot>{{ displayText }}</slot>
        </div>
    </el-tooltip>
</template>

<script setup lang="ts">
import { ref, defineProps, computed } from "vue";

const props = defineProps({
    text: {
        type: [String, Number],
        default: undefined
    },
    placement: {
        type: String,
        default: "top",
    },
    content: {
        type: String,
        default: undefined
    },
    // 默认超出一行省略
    lineNumber: {
        type: Number,
        default: 1,
    },
    // 空值显示的占位符
    emptyPlaceholder: {
        type: String,
        default: "-"
    }
});

const styleObj = computed(() => {
    return { "-webkit-line-clamp": props.lineNumber };
});

const showTooltip = ref(true);

// 计算显示的文本，如果为空则显示占位符
const displayText = computed(() => {
    if (props.text === null || props.text === undefined || props.text === '') {
        return props.emptyPlaceholder;
    }
    return String(props.text);
});

// 判断当前值是否为空
const isEmptyValue = computed(() => {
    return props.text === null || props.text === undefined || props.text === '';
});

function onMouseEnter(e) {
    // 如果是空值，不显示tooltip
    if (isEmptyValue.value) {
        showTooltip.value = false;
        return;
    }

    const dom = e.target;
    showTooltip.value = !(
        dom.offsetWidth < dom.scrollWidth ||
        dom.offsetHeight < dom.scrollHeight
    );
}
</script>

<style lang="scss" scoped>
.text-ellipsis-multiple {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    word-break: break-all;
}

#text:hover {
    cursor: pointer;
}
</style>