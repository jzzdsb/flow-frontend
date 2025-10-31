/**
 * Copyright (C) 2024
 * All rights reserved, Designed By GcbdNovaX
 * 注意：
 * 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
 * 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
 * 一经发现盗用、分享等行为，将追究法律责任，后果自负
 */
import { http } from "@/utils/http";

function getPage(query: any) {
  return http.request<any>("get", "/upms/log/page", { params: query });
}
function delObj(id) {
  return http.request<any>("delete", "/upms/log/" + id);
}
function addObj(obj) {
  return http.request<any>("post", "/upms/log/", { data: obj });
}
function getObj(id) {
  return http.request<any>("get", "/upms/log/" + id);
}
function putObj(obj) {
  return http.request<any>("put", "/upms/log/", { data: obj });
}
function sendLogs(logsList) {
  return http.request<any>("post", "/upms/log/logs", { data: logsList });
}
export { getPage, delObj, addObj, getObj, putObj, sendLogs };
