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
  return http.request<any>("get", "/upms/agreementconfig/page", {
    params: query
  });
}

function addObj(obj) {
  return http.request<any>("post", "/upms/agreementconfig", {
    data: obj
  });
}

function getObj(id) {
  return http.request<any>("get", "/upms/agreementconfig/" + id);
}

function delObj(id) {
  return http.request<any>("delete", "/upms/agreementconfig/" + id);
}

function putObj(obj) {
  return http.request<any>("put", "/upms/agreementconfig", {
    data: obj
  });
}
/**
 * 根据类型获取协议内容
 * @param type 类型在字典中配置 agreement_type  已有: 1"会员卡协议" 2"租户充值" 3"用户协议" 4"隐私政策"
 * @returns
 */
function getObjByType(agreementType: string) {
  return http.request<any>(
    "get",
    "/upms/agreementconfig/type/" + agreementType
  );
}

/**
 * 根据类型获取平台协议内容
 * @param type 类型在字典中配置 agreement_type  已有: 1 租户充值协议
 * @returns
 */
function getObjByTypePlatform(agreementType: string) {
  return http.request<any>(
    "get",
    "/upms/agreementconfig/type/" + agreementType,
    {},
    {
      isPlatform: true
    }
  );
}

export {
  getPage,
  addObj,
  getObj,
  delObj,
  putObj,
  getObjByType,
  getObjByTypePlatform
};
