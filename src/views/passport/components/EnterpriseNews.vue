<template>
  <div v-loading="loading" class="flex-main">
    <div
      v-show="queryFrom.page.current > 1"
      class="icon-size icon-rotate-180"
      @click="prePage"
    >
      <el-icon color="primary" class="icon-rotate-180"><ArrowLeft /></el-icon>
    </div>
    <div class="news-list">
      <el-row :gutter="24">
        <el-col
          v-for="(item, index) in articleList"
          :key="index"
          :span="24 / pageSize"
        >
          <el-card class="news-card" @click="jumpToPage(item)">
            <img :src="item.picUrl" alt="新闻图片" class="news-image" />
            <div class="news-content">
              <h3 class="news-title">{{ item.articleTitle }}</h3>
              <el-text class="news-description">{{
                item.articleIntroduction
              }}</el-text>
              <div class="news-meta">
                <span class="news-date">{{ item.enableTime }}</span>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
    <div v-show="getNextPageBtnShow" class="icon-size" @click="nextPage">
      <el-icon><ArrowRight /></el-icon>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from "vue";
import { onMounted } from "vue";
import { getPage as getArticlePage } from "@/api/passport/portalarticleinfo";
import { ElMessage } from "element-plus";

const articleList = ref([]);
const loading = ref(false);
const props = defineProps({
  pageSize: {
    type: Number,
    default: 4
  }
});
const queryFrom = reactive({
  page: {
    current: 1,
    size: 4,
    enable: 1
  }
});

onMounted(() => {
  if (props.pageSize) {
    queryFrom.page.size = props.pageSize;
  }
  queryPage();
});

const queryPage = () => {
  loading.value = true;
  getArticlePage(queryFrom.page)
    .then(res => {
      articleList.value = res.data?.records || [];
      queryFrom.page.total = res.data.total;
    })
    .finally(() => {
      loading.value = false;
    });
};
const getNextPageBtnShow = computed(() => {
  const { current, size, total } = queryFrom.page;
  // 下一页查询的数据是多少
  let nextTotal = (current + 1) * size;

  if (nextTotal - total < size) {
    return true;
  }
  return false;
});

const nextPage = () => {
  const { current, size, total } = queryFrom.page;
  let nextTotal = (current + 1) * size;

  if (nextTotal - total <= size) {
    queryFrom.page.current = current + 1;
    queryPage();
  }
};

const prePage = () => {
  queryFrom.page.current = queryFrom.page.current - 1;
  queryPage();
};

const jumpToPage = item => {
  if (item.jumpUrl) {
    setTimeout(() => {
      window.open(item.jumpUrl, "_blank");
    }, 300);
  } else {
    ElMessage({
      message: "链接为空，不能跳转，清先配置文章地址",
      type: "warning"
    });
  }
};
</script>

<style scoped>
.news-list {
  width: 100%;
}

.icon-size {
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 30px;
  cursor: pointer;
  height: 80px;
  width: 25px;
  border-start-end-radius: 40px;
  border-end-end-radius: 40px;
  font-weight: bold;
  transition: all 0.3s ease-in;
}

.icon-rotate-180 {
  transform: rotate(180deg);
}

.icon-size:hover {
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
}

.icon-size:active {
  font-size: 40px;
}

.flex-main {
  display: flex;
  align-items: center;
  justify-content: start;
  gap: 0;
}

.news-card {
  height: 360px;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
  transition: box-shadow 0.3s ease;
}

.news-card:hover {
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
}

.news-card:active {
  box-shadow: 0 0 40px rgba(0, 0, 0, 0.2);
}

.news-image {
  width: 100%;
  height: 150px;
  object-fit: cover;
}

.news-content {
  display: flex;
  flex-direction: column;
}

.news-title {
  font-size: 15px;
  margin-bottom: 10px;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2; /* 限制显示的行数为3 */
  overflow: hidden;
}

.news-description {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 4; /* 限制显示的行数为3 */
  overflow: hidden;
  font-size: 13px;
  color: #666;
  margin-bottom: 10px;
}

.news-meta {
  font-size: 12px;
  color: #999;
}

.news-date {
}
.icon-show {
  width: 0;
  transition: all 0.3s ease-in;
}
</style>
