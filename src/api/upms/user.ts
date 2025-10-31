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
  return http.request<any>("get", "/upms/user/page", { params: query });
}
function getCount(query) {
  return http.request<any>("get", "/upms/user/count", { params: query });
}
function addObj(obj) {
  return http.request<any>("post", "/upms/user", { data: obj });
}
function getObj(id) {
  return http.request<any>("get", "/upms/user/" + id);
}
// 用户精简列表
function getUserList() {
  return http.request<any>("get", "/upms/user/list");
}
function delObj(id) {
  return http.request<any>("delete", "/upms/user/" + id);
}
function putObj(obj) {
  return http.request<any>("put", "/upms/user", { data: obj });
}
function editPassword(obj) {
  return http.request<any>("put", "/upms/user/password", { data: obj });
}
function editObj(obj) {
  return http.request<any>("put", "/upms/user/edit", { data: obj });
}
function bindPhone(obj) {
  return http.request<any>("put", "/upms/user/phone", { data: obj });
}
export {
  getPage,
  getCount,
  addObj,
  getObj,
  delObj,
  putObj,
  editPassword,
  editObj,
  bindPhone,
  getUserList
};

/**
 * 用户表对象类型声明
 */
export interface ObjVO {
  /** 主键ID */
  id?: string;
  /** 用户名 */
  username?: string;
  /** 邮箱 */
  email?: string;
  /** 密码 */
  password?: string;
  /** 随机盐 */
  salt?: string;
  /** 手机号 */
  phone?: string;
  /** 头像 */
  avatar?: string;
  /** 机构ID */
  organId?: string;
  /** 0-正常，9-锁定 */
  lockFlag?: string;
  /** 微信openid */
  wxOpenid?: string;
  /** QQ openid */
  qqOpenid?: string;
  /** 账号类型：-1、系统管理员；1、租户管理员；2、店铺管理员；3、供应商账号 */
  type?: string;
  /** 店铺ID */
  shopId?: string;
  /** 供应商ID */
  supplierId?: string;
  /** 订单短信开关（1开 0关） */
  smsSwitchOrder?: string;
  /** 订单消息推送开关（1开 0关） */
  pushSwitchOrder?: string;
  /** 是否客服（1是 0否） */
  isKefu?: string;
  /** 昵称（客服系统中展示的名称） */
  nickName?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
