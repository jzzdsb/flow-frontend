import { getPluginsList } from "./build/plugins";
import { include, exclude } from "./build/optimize";
import { type UserConfigExport, type ConfigEnv, loadEnv } from "vite";
import {
  root,
  alias,
  warpperEnv,
  pathResolve,
  __APP_INFO__
} from "./build/utils";
// const url = "http://www.gcbd.com:9999"; 已改成使用环境变量 VITE_API_URL = "http://www.gcbd.com:9999";

export default ({ mode }: ConfigEnv): UserConfigExport => {
  const {
    VITE_CDN,
    VITE_PORT,
    VITE_COMPRESSION,
    VITE_PUBLIC_PATH,
    VITE_PUBLIC_API_PATH,
    VITE_API_URL
  } = warpperEnv(loadEnv(mode, root));
  return {
    base: VITE_PUBLIC_PATH,
    root,
    resolve: {
      alias
    },
    // 服务端渲染
    server: {
      // 端口号
      port: VITE_PORT,
      host: "0.0.0.0",
      // 本地跨域代理 https://cn.vitejs.dev/config/server-options.html#server-proxy
      proxy: {
        // 前后端联调可以将微服务直连开发服务，如：http://localhost:80/sasac-cloud/dp/technology直接访问http://localhost:8080
        [VITE_PUBLIC_API_PATH + "/aaatechnology"]: {
          // target: "http://10.139.3.81:6008",
          target: VITE_API_URL,
          changeOrigin: true, //允许跨域设置
          ws: true, //websocket代理设置: 本地开发的ws连接必须,否则连不上
          rewrite: path =>
            path.replace(new RegExp(`^${VITE_PUBLIC_API_PATH}/technology`), "")
        },
        // 其他服务直接走网关 放最后
        // VITE_PUBLIC_PATH: url,
        [VITE_PUBLIC_API_PATH]: {
          target: VITE_API_URL,
          changeOrigin: true, //允许跨域设置
          ws: true, //websocket代理设置: 本地开发的ws连接必须,否则连不上
          rewrite: path =>
            path.replace(new RegExp(`^${VITE_PUBLIC_API_PATH}`), "")
        }
      },
      // 预热文件以提前转换和缓存结果，降低启动期间的初始页面加载时长并防止转换瀑布
      warmup: {
        clientFiles: ["./index.html", "./src/{views,components}/*"]
      }
    },
    plugins: [getPluginsList(VITE_CDN, VITE_COMPRESSION)],
    // https://cn.vitejs.dev/config/dep-optimization-options.html#dep-optimization-options
    optimizeDeps: {
      // include,
      include: [
        ...include,
        // 添加红莲花浏览器需要的polyfill
        "core-js/stable",
        "regenerator-runtime/runtime"
      ],
      exclude
    },
    build: {
      // https://cn.vitejs.dev/guide/build.html#browser-compatibility
      // target: "es2020",
      // target: "es2015",
      outDir: "dist" + VITE_PUBLIC_PATH,
      sourcemap: false,
      // 消除打包大小超过警告
      chunkSizeWarningLimit: 10000,
      rollupOptions: {
        input: {
          index: pathResolve("./index.html", import.meta.url)
        },
        // 静态资源分类打包
        output: {
          chunkFileNames: `static/js/[name]-[hash].js`,
          entryFileNames: `static/js/[name]-[hash].js`,
          assetFileNames: `static/[ext]/[name]-[hash].[ext]`,
          experimentalMinChunkSize: 1024 * 10,
          // 新增手动分包策略
          manualChunks(id) {
            if (id.includes("node_modules")) {
              if (id.includes("pinia")) {
                return "vendor-pinia";
              }
              if (id.includes("vue-router")) {
                return "vendor-vue-router";
              }
              // 1. 核心框架
              if (id.includes("@vue/")) {
                return "vendor-vue-core";
              }
              // 2. UI库（红莲花兼容）
              if (id.includes("element-plus")) {
                return "vendor-element"; // 合并为单个包
              }
              // 3. 大数据可视化
              if (id.includes("echarts")) {
                return "vendor-echarts";
              }
            }
          }
        }
      }
    },
    esbuild: {
      supported: {
        // 此配置仅告知 esbuild 目标环境支持顶级 await,避免打包报错 https://github.com/Menci/vite-plugin-top-level-await/issues/60#issuecomment-2558833720
        "top-level-await": true
      }
    },
    define: {
      __INTLIFY_PROD_DEVTOOLS__: false,
      __APP_INFO__: JSON.stringify(__APP_INFO__)
    },
    css: {
      preprocessorOptions: {
        scss: {
          api: "modern-compiler" // 或 "modern", "legacy
        }
      }
    }
  };
};
