<template>
  <div ref="ysPieOneRef" class="pie-main" @click="$emit('YsPieOneClick', earlyType)">

  </div>
</template>

<script setup lang="ts">
import {onMounted, ref, defineProps, watch} from 'vue'
import * as echarts from 'echarts'

const prop = defineProps({
  textColor: {
    type: String,
    default: '#ed2e2c'
  },
  subTextColor: {
    type: String,
    default: '#2b2b2b'
  },
  pieBgColor: {
    type: String,
    default: '#ed2e2c'
  },
  text: {
    type: String || Number,
    default: '标题'
  },
  subText: {
    type: String  || Number,
    default: '副标题'
  },
  earlyType: String,
})
const ysPieOneRef = ref(null)
const ysPieOneEcharts = ref(null)
onMounted(() => {
  if (!ysPieOneEcharts.value) {
    ysPieOneEcharts.value = echarts.init(ysPieOneRef.value)
  }
  initYsPieOneEcharts()
  window.addEventListener('resize', () => {
    if (ysPieOneEcharts.value) {
      ysPieOneEcharts.value.resize()
    }
  })
})

watch(prop, () => {
  initYsPieOneEcharts()
},{deep: true})
// 初始化圆
function initYsPieOneEcharts() {
  console.log('props', prop.text)
  let option = {
    tooltip: {
      trigger: 'item',
      show: false
    },
    color: prop.pieBgColor,
    title: {
      text: prop.text,
      subtext: prop.subText,
      left: 'center',
      top: '40%',
      textStyle: {
        fontSize: 30,
        color: prop.textColor
      },
      subtextStyle: {
        fontSize: 12,
        fontWeight: 500,
        color: prop.subTextColor
      }
    },
    series: [
      {
        name: 'Access From',
        type: 'pie',
        radius: ['50%', '70%'],
        center: ['50%', '50%'],
        avoidLabelOverlap: false,
        label: {
          show: false,
          position: 'center'
        },
        emphasis: {
          label: {
            show: false,
            fontSize: 16,
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: false
        },
        data: [
          { value: 100 },
        ]
      }
    ]
  }
  ysPieOneEcharts.value.setOption(option)
}
</script>

<style scoped>
.pie-main {
  width: 100%;
  height: 100%;
  cursor: pointer;
}
</style>
