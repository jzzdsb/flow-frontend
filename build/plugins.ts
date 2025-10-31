import { cdn } from "./cdn";
import vue from "@vitejs/plugin-vue";
import { pathResolve } from "./utils";
import { viteBuildInfo } from "./info";
import svgLoader from "vite-svg-loader";
import type { PluginOption } from "vite";
import vueJsx from "@vitejs/plugin-vue-jsx";
import { configCompressPlugin } from "./compress";
import removeNoMatch from "vite-plugin-router-warn";
import { visualizer } from "rollup-plugin-visualizer";
import removeConsole from "vite-plugin-remove-console";
import { codeInspectorPlugin } from "code-inspector-plugin";

import VueI18nPlugin from "@intlify/unplugin-vue-i18n/vite";
// 可以让你在模块的最高层中使用 await 操作符
import topLevelAwait from "vite-plugin-top-level-await";
// 自动导入组件插件
import Components from "unplugin-vue-components/vite";
// 浏览器兼容 https://www.npmjs.com/package/@vitejs/plugin-legacy
// import legacy from "@vitejs/plugin-legacy";
// vxe-table按需加载
import { lazyImport, VxeResolver } from "vite-plugin-lazy-import";
export function getPluginsList(
  VITE_CDN: boolean,
  VITE_COMPRESSION: ViteCompression
): PluginOption[] {
  const lifecycle = process.env.npm_lifecycle_event;
  return [
    vue({
      template: {
        compilerOptions: { isCustomElement: tag => tag.startsWith("wc-") } // 瀑布流插件 https://github.com/huodoushigemi/wc-flow-layout
      }
    }),
    // jsx、tsx语法支持
    vueJsx(),
    VueI18nPlugin({
      jitCompilation: true,
      include: [pathResolve("/src/locales/lang/**")]
    }),
    lazyImport({
      resolvers: [
        VxeResolver({
          libraryName: "vxe-pc-ui"
        }),
        VxeResolver({
          libraryName: "vxe-table"
        })
      ]
    }),
    /**
     * 在页面上按住组合键时，鼠标在页面移动即会在 DOM 上出现遮罩层并显示相关信息，点击一下将自动打开 IDE 并将光标定位到元素对应的代码位置
     * Mac 默认组合键 Option + Shift
     * Windows 默认组合键 Alt + Shift
     * 更多用法看 https://inspector.fe-dev.cn/guide/start.html
     */
    codeInspectorPlugin({
      bundler: "vite",
      hideConsole: true
    }),
    viteBuildInfo(),
    /**
     * 开发环境下移除非必要的vue-router动态路由警告No match found for location with path
     * 非必要具体看 https://github.com/vuejs/router/issues/521 和 https://github.com/vuejs/router/issues/359
     * vite-plugin-router-warn只在开发环境下启用，只处理vue-router文件并且只在服务启动或重启时运行一次，性能消耗可忽略不计
     */
    removeNoMatch(),
    // mock支持
    // vitePluginFakeServer({
    //   logger: false,
    //   include: "mock",
    //   infixName: false,
    //   enableProd: true
    // }),
    // svg组件化支持
    svgLoader(),
    VITE_CDN ? cdn : null,
    configCompressPlugin(VITE_COMPRESSION),
    // 线上环境删除console
    removeConsole({
      external: [
        "src/assets/iconfont/iconfont.js",
        "src/assets/iconfont-joolun/iconfont.js"
      ]
    }),
    // 打包分析
    lifecycle === "report"
      ? visualizer({ open: true, brotliSize: true, filename: "report.html" })
      : (null as any),
    topLevelAwait({
      // The export name of top-level await promise for each chunk module
      promiseExportName: "__tla",
      // The function to generate import names of top-level await promise in each chunk module
      promiseImportName: i => `__tla_${i}`
    }),
    Components({
      // 自动导入组件插件
      dirs: ["src/components", "src/views/mall/pagedevise/devise/components"],
      extensions: ["vue", "tsx"],
      // 配置文件生成位置
      dts: "types/auto-components.d.ts"
    })
    // 浏览器兼容(会增加打包时间和文件大小)
    // legacy({
    //   targets: [
    //     "> 0.5%",
    //     "last 2 versions",
    //     "Firefox ESR",
    //     "not dead",
    //     // 信创环境浏览器
    //     "Chrome >= 45",
    //     "Firefox >= 38",
    //     "Explorer >= 10",
    //     "Edge >= 12",
    //     "iOS >= 9",
    //     "Safari >= 9",
    //     "Android >= 4.4",
    //     "Opera >= 30"
    //   ], //需要兼容的目标列表，可以设置多个
    //   additionalLegacyPolyfills: ["regenerator-runtime/runtime"],
    //   renderLegacyChunks: true
    // })
  ];
}
