/**
 * Copyright (C) 2024
 * All rights reserved, Designed By GcbdNovaX
 * 注意：
 * 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
 * 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
 * 一经发现盗用、分享等行为，将追究法律责任，后果自负
 */
import { http } from "@/utils/http";
function getClient(id) {
  return http.request<any>("get", "/upms/client/" + id);
}
function authorize(query) {
  return http.request<any>("get", "/auth/oauth2/authorize", { params: query });
}
function getPage(query) {
  return http.request<any>("get", "/upms/client/page", { params: query });
}
function addObj(obj) {
  return http.request<any>("post", "/upms/client/", { data: obj });
}
function getObj(id) {
  return http.request<any>("get", "/upms/client/" + id);
}
function delObj(id) {
  return http.request<any>("delete", "/upms/client/" + id);
}
function putObj(obj) {
  return http.request<any>("put", "/upms/client", { data: obj });
}
export { authorize, getClient, getPage, addObj, getObj, delObj, putObj };
