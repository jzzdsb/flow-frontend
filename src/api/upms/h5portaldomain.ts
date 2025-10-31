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
  return http.request<any>("get", "/upms/h5portaldomain/page", {
    params: query
  });
}
function addObj(obj) {
  return http.request<any>("post", "/upms/h5portaldomain", { data: obj });
}
function getObj(id) {
  return http.request<any>("get", "/upms/h5portaldomain/" + id);
}
function delObj(id) {
  return http.request<any>("delete", "/upms/h5portaldomain/" + id);
}
function putObj(obj) {
  return http.request<any>("put", "/upms/h5portaldomain", { data: obj });
}
// 如果没有域名,就调用该接口重置默认域名
function defaultDomain(type?) {
  return http.request<any>("post", "/upms/h5portaldomain/default", {
    data: { type: type || 1 }
  });
}
// 开启协议 http or https
function openProtocol(id: string, protocol: "http" | "https") {
  return http.request<any>("post", "/upms/h5portaldomain/nginx/server", {
    data: {
      id,
      protocol
    }
  });
}
// 关闭协议
function closeProtocol(id: string, protocol: "http" | "https") {
  return http.request<any>("delete", "/upms/h5portaldomain/nginx/server", {
    data: {
      id,
      protocol
    }
  });
}
// 开启http转https
function httpToHttpsOn(id: string) {
  return http.request<any>(
    "post",
    "/upms/h5portaldomain/nginx/server/httptohttps/on",
    {
      data: { id }
    }
  );
}
// 关闭http转https
function httpToHttpsOff(id: string) {
  return http.request<any>(
    "post",
    "/upms/h5portaldomain/nginx/server/httptohttps/off",
    {
      data: { id }
    }
  );
}
// 上传https证书
function sslUpload(id: string) {
  return http.request<any>("post", "/upms/h5portaldomain/ssl/upload", {
    data: { id }
  });
}
export {
  getPage,
  addObj,
  getObj,
  delObj,
  putObj,
  defaultDomain,
  openProtocol,
  closeProtocol,
  sslUpload,
  httpToHttpsOff,
  httpToHttpsOn
};
