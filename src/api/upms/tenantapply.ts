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
  return http.request<any>("get", "/upms/tenantapply/page", {
    params: query
  });
}

function addObj(obj) {
  return http.request<any>("post", "/upms/tenantapply", {
    data: obj
  });
}

function getObj(id) {
  return http.request<any>("get", "/upms/tenantapply/" + id);
}

function delObj(id) {
  return http.request<any>("delete", "/upms/tenantapply/" + id);
}

function putObj(obj) {
  return http.request<any>("put", "/upms/tenantapply/addedit", {
    data: obj
  });
}

function getOne(query) {
  return http.request<any>("get", "/upms/tenantapply/one", { params: query });
}

function verifyObj(obj) {
  return http.request<any>("put", "/upms/tenantapply/verify", { data: obj });
}
export { getPage, addObj, getObj, delObj, putObj, getOne, verifyObj };
/**
 * 租户入驻申请表对象类型声明
 */
export interface ObjVO {
  /** PK */
  id?: string;
  /** 租户管理员用户名 */
  userUsername?: string;
  /** 租户管理员密码 */
  userPassword?: string;
  /** 租户管理员手机号 */
  userPhone?: string;
  /** 租户名 */
  name?: string;
  /** 公司名 */
  companyName?: string;
  /** 公司信用代码 */
  companyCode?: string;
  /** 公司营业执照 */
  companyLicense?: string;
  /** 审核状态（0：审核中；1：审核通过；2：审核不通过） */
  status?: string;
  /** 审核细节说明 */
  applyDetail?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
