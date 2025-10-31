// src/polyfills/redlotus.ts

// 1. 红莲花浏览器缺失的现代API补丁
if (!window.Promise) {
  import("core-js/features/promise").then(() => {
    console.log("[RedLotus] Promise polyfill loaded");
  });
}

// 2. 修复requestAnimationFrame兼容性问题
if (!window.requestAnimationFrame) {
  window.requestAnimationFrame = callback => {
    return setTimeout(callback, 16);
  };
  console.warn("[RedLotus] Using setTimeout代替requestAnimationFrame");
}

// 3. 性能优化配置
window.__REDLOTUS_OPTIMIZE__ = {
  disableComplexAnimations: () => {
    document.documentElement.classList.add("redlotus-simple-mode");
    console.log("[RedLotus] 已禁用复杂动画");
  },
  enableLowPerfMode: () => {
    localStorage.setItem("__REDLOTUS_LOW_PERF__", "true");
  }
};

// 4. 特殊样式注入
const style = document.createElement("style");
style.textContent = `
  .redlotus-simple-mode {
    --animation-duration: 0.01s !important;
    * {
      transition: none !important;
      animation: none !important;
    }
  }
`;
document.head.appendChild(style);

// 5. 环境检测（示例）
export const checkLegacyEnv = () => {
  const isExtremeLegacy =
    /MSIE [6-9]|Trident|RedLotusBrowser\/[1-4]/.test(navigator.userAgent) ||
    typeof Proxy === "undefined";
  if (isExtremeLegacy) {
    window.__IS_LEGACY_ENV__ = true;
  }
  return isExtremeLegacy;
};
// 初始化检查
checkLegacyEnv();
