/**
 * Copyright (C) 2024
 * All rights reserved, Designed By GcbdNovaX
 * 注意：
 * 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
 * 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
 * 一经发现盗用、分享等行为，将追究法律责任，后果自负
 */
import { http } from "@/utils/http";
function getPage(query) {
  return http.request<any>("get", "/upms/dict/page", { params: query });
}
function addObj(obj) {
  return http.request<any>("post", "/upms/dict/", { data: obj });
}
function getObj(id) {
  return http.request<any>("get", "/upms/dict/" + id);
}
function delObj(row) {
  return http.request<any>("delete", "/upms/dict/" + row.id);
}
function putObj(obj) {
  return http.request<any>("put", "/upms/dict/", { data: obj });
}
function getPage2(query) {
  return http.request<any>("get", "/upms/dict/item/page", { params: query });
}
function addObj2(obj) {
  return http.request<any>("post", "/upms/dict/item", { data: obj });
}
function getObj2(id) {
  return http.request<any>("get", "/upms/dict/item/" + id);
}
function delObj2(id) {
  return http.request<any>("delete", "/upms/dict/item/" + id);
}
function putObj2(obj) {
  return http.request<any>("put", "/upms/dict/item", { data: obj });
}
function remote(type) {
  return http.request<any>("get", "/upms/dict/type/" + type);
}
export {
  getPage,
  addObj,
  getObj,
  delObj,
  putObj,
  getPage2,
  addObj2,
  getObj2,
  delObj2,
  putObj2,
  remote
};
/**
 * 对象字段说明
 */
export interface ObjVO {
  /** 编号 */
  id?: string;
  /** 类型 */
  type?: string;
  /** 描述 */
  description?: string;
  /** 备注信息 */
  remarks?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
