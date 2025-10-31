/**
 * Copyright (C) 2024
 * All rights reserved, Designed By GcbdNovaX
 * 注意：
 * 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
 * 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
 * 一经发现盗用、分享等行为，将追究法律责任，后果自负
 */
import { http } from "@/utils/http";
// 树形企业菜单
function fetchTree(query?) {
  return http.request<any>("get", "/upms/organ/tree", { params: query });
}
function getList(query) {
  return http.request<any>("get", "/upms/organ/list", { params: query });
}
function addObj(obj) {
  return http.request<any>("post", "/upms/organ", { data: obj });
}
function getObj(id) {
  return http.request<any>("get", "/upms/organ/" + id);
}
function delObj(id) {
  return http.request<any>("delete", "/upms/organ/" + id);
}
function putObj(obj) {
  return http.request<any>("put", "/upms/organ", { data: obj });
}

// 一级监管企业
function getSuperviseApi() {
  return http.request<any>("get", "/upms/organ/firstEnterprise");
}

// 企业树
function getTreeApi(query?) {
  return http.request<any>("get", "/upms/organ/getTree", { params: query });
}

export { fetchTree, getList, addObj, getObj, delObj, putObj, getSuperviseApi, getTreeApi };
