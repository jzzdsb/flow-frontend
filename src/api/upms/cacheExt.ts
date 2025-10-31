import { http } from "@/utils/http";

/**
 * 清除指定key的缓存
 * @param {string} key
 * @returns
 */
function clearByKey(key) {
  return http.request<any>("delete", "/upms/cache/clear?key=" + key);
}

/**
 * 清除所有缓存
 * @returns
 */
function clearAll() {
  return http.request<any>("delete", "/upms/cache/clearAll");
}

/**
 * 获取缓存信息
 * @returns
 */
function getInfo() {
  return http.request<any>("get", "/upms/cache/info");
}

export { clearByKey, clearAll, getInfo };
