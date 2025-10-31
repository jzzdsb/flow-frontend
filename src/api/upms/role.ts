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
  return http.request<any>("get", "/upms/role/page", { params: query });
}

function getList(query) {
  return http.request<any>("get", "/upms/role/list", { params: query });
}
function getObj(id) {
  return http.request<any>("get", "/upms/role/" + id);
}
function addObj(obj) {
  return http.request<any>("post", "/upms/role", { data: obj });
}
function putObj(obj) {
  return http.request<any>("put", "/upms/role", { data: obj });
}
function delObj(id) {
  return http.request<any>("delete", "/upms/role/" + id);
}
function permissionUpd(obj) {
  return http.request<any>("put", "/upms/role/menu", { data: obj });
}
function fetchRoleTree(roleId) {
  return http.request<any>("get", "/upms/menu/tree/" + roleId);
}
function fetchRoleTreeTenant(tenantId) {
  return http.request<any>("get", "/upms/menu/tree/tenant/" + tenantId);
}
function list() {
  return http.request<any>("get", "upms/role/list");
}
export {
  getPage,
  getList,
  getObj,
  addObj,
  putObj,
  delObj,
  permissionUpd,
  fetchRoleTree,
  fetchRoleTreeTenant,
  list
};
