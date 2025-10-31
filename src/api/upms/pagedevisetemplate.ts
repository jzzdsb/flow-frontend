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
  return http.request<PageRespVO>("get", "/upms/pagedevisetemplate/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/upms/pagedevisetemplate", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/upms/pagedevisetemplate/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/upms/pagedevisetemplate/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/upms/pagedevisetemplate", {
    data: obj
  });
}
export { getPage, addObj, getObj, delObj, putObj };
/**
 * 页面装修模板对象类型声明
 */
export interface ObjVO {
  /** PK */
  id?: string;
  /** 页面类型，存各个页面的路径 */
  pageType?: string;
  /** 页面名字 */
  pageName?: string;
  /** 页面内容 */
  pageComponent?: string;
  /** 应用类型（mobile、pc） */
  clientType?: string;
  /** 页面图片 */
  pageImg?: string;
  /** 页面描述 */
  pageDesc?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
