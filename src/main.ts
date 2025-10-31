import App from "./App.vue";
import router from "./router";
import { setupStore } from "@/store";
import { getPlatformConfig } from "./config";
import { MotionPlugin } from "@vueuse/motion";
// import { useEcharts } from "@/plugins/echarts";
import { createApp, type Directive } from "vue";
// elementPlus 组件UI注册
import { useElementPlus } from "@/plugins/elementPlus";
import * as ElementPlusIconsVue from "@element-plus/icons-vue";
import { injectResponsiveStorage } from "@/utils/responsive";
// 给avue框架使用的
import { axios } from "@/utils/http";
// 国际化
import { localesLangData, setupI18n } from "@/locales/setupI18n";
// 自定义公共样式
import "./style/common.scss";
// 引入重置样式
import "./style/reset.scss";
// 导入公共样式
import "./style/index.scss";
// 一定要在main.ts中导入tailwind.css，防止vite每次hmr都会请求src/style/index.scss整体css文件导致热更新慢的问题
import "./style/tailwind.css";
import "element-plus/dist/index.css";
// 导入字体图标
import "./assets/iconfont/iconfont.js";
import "./assets/iconfont/iconfont.css";
// 导入字体图标
import "./assets/iconfont-joolun/iconfont.js";
import "./assets/iconfont-joolun/iconfont.css";

const app = createApp(App);

// elementUI图标库
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component);
}
// 自定义指令
import * as directives from "@/directives";
Object.keys(directives).forEach(key => {
  app.directive(key, (directives as { [key: string]: Directive })[key]);
});

// 全局注册@iconify/vue图标库
import {
  FontIcon,
  IconifyIconOffline,
  IconifyIconOnline
} from "./components/re-icon";
app.component("IconifyIconOffline", IconifyIconOffline);
app.component("IconifyIconOnline", IconifyIconOnline);
app.component("FontIcon", FontIcon);
import BasicContainer from "./components/basic-container/index.vue";
app.component("BasicContainer", BasicContainer);

import AmountText from "./components/amount-text/index.vue";
app.component("AmountText", AmountText);

// 全局注册vue-tippy 这是一个基于Tippy.js的Vue提示条插件 https://vue-tippy.netlify.app/
import "tippy.js/dist/tippy.css";
import "tippy.js/themes/light.css";
import VueTippy from "vue-tippy";
app.use(VueTippy);
// 引入Avue
import Avue from "@smallwei/avue";
import "@smallwei/avue/lib/index.css";

// 解决v-html 的安全隐患
import VueDOMPurifyHTML from "vue-dompurify-html";

getPlatformConfig(app).then(async config => {
  injectResponsiveStorage(app, config);
  await setupI18n(app);
  setupStore(app);
  app.use(router);
  await router.isReady();
  app.use(MotionPlugin);
  window.axios = axios;
  // Avue 的全局配置 https://avuejs.com/docs/global.html
  app.use(Avue, {
    axios,
    locale: localesLangData,
    formOption: {
      labelPosition: "left", // 表单label的位置默认左对齐
      labelWidth: 100 // 表单label的默认宽度
    }
  });
  app.use(useElementPlus);
  app.use(VueDOMPurifyHTML);
  app.mount("#app");
});
