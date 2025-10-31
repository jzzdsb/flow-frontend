/**
 * Copyright (C) 2024
 * All rights reserved, Designed By GcbdNovaX
 * 注意：
 * 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
 * 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
 * 一经发现盗用、分享等行为，将追究法律责任，后果自负
 */
import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/upms/configstorage/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/upms/configstorage", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/upms/configstorage/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/upms/configstorage/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/upms/configstorage", {
    data: obj
  });
}
function getObj2() {
  return http.request<any>("get", "/upms/configstorage");
}
export { getPage, addObj, getObj, delObj, putObj, getObj2 };
/**
 * 对象类型声明
 */
export interface ObjVO {
  /** PK */
  id?: string;
  /** 是否自配服务(1:是;0:否，用户平台存储配置) */
  isSelf?: string;
  /** 存储类型1、阿里OSS；2、七牛云；3、minio */
  storageType?: string;
  /** 地域节点 */
  endpoint?: string;
  /** access_key */
  accessKeyId?: string;
  /** access_secret */
  accessKeySecret?: string;
  /** 域名 */
  bucket?: string;
  /** 图片水印内容 */
  waterMarkContent?: string;
}
