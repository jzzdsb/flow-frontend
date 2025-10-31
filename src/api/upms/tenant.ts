/**
 * Copyright (C) 2024
 * All rights reserved, Designed By GcbdNovaX
 * 注意：
 * 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
 * 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
 * 一经发现盗用、分享等行为，将追究法律责任，后果自负
 */
import { http } from "@/utils/http";

export const getPage = query => {
  return http.request<any>("get", "/upms/tenant/page", {
    params: query
  });
};

export const getList = query => {
  return http.request<any>("get", "/upms/tenant/list", {
    params: query
  });
};

export const addObj = obj => {
  return http.request<any>("post", "/upms/tenant", {
    data: obj
  });
};

export const getObj = id => {
  return http.request<any>("get", "/upms/tenant/" + id);
};

export const delObj = id => {
  return http.request<any>("delete", "/upms/tenant/" + id);
};

export const putObj = obj => {
  return http.request<any>("put", "/upms/tenant", {
    data: obj
  });
};

export const getObjOutSide = id => {
  return http.request<any>("get", "/upms/tenant/outside/" + id);
};

export const getPageOutSide = query => {
  return http.request<any>("get", "/upms/tenant/outside/page", {
    params: query
  });
};
export const putObjPackage = obj => {
  return http.request<any>("put", "/upms/tenant/package", {
    data: obj
  });
};
export const putObjStatus = obj => {
  return http.request<any>("put", "/upms/tenant/status", {
    data: obj
  });
};

export const putObjExpireTime = obj => {
  return http.request<any>("put", "/upms/tenant/expiretime", {
    data: obj
  });
};

export const getSwitchTenantList = (query?: string) => {
  return http.request<any>("get", "/upms/tenant/list/my", {
    params: query
  });
};

export const initTenantDataBase = obj => {
  return http.request("post", "/upms/tenant/database/init/" + obj.id, {
    data: obj
  });
};

export const syncTenantPackage = obj => {
  return http.request("post", "/upms/tenant/package/sync/" + obj.id, {
    data: obj
  });
};

export function getCount(query) {
  return http.request<any>("get", "/upms/tenant/count", { params: query });
}
/**
 * 获取当前租户信息
 */
export const getMyTenant = query => {
  return http.request<any>("get", "/upms/tenant/my", {
    params: query
  });
};
