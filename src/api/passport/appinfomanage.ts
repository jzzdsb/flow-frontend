import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/passport/appinfomanage/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/passport/appinfomanage", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/passport/appinfomanage/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/passport/appinfomanage/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/passport/appinfomanage", {
    data: obj
  });
}
function getJumpUrl(code: string) {
  return http.request<ObjVO>("get", "/passport/appinfomanage/redirect/" + code);
}
function getCommonApp() {
  return http.request<ObjVO>("get", "/passport/appinfomanage/getCommonApps");
}
function getAppTypes() {
  return http.request<any>("get", "/upms/dict/type/app_type");
}

export {
  getPage,
  addObj,
  getObj,
  delObj,
  putObj,
  getJumpUrl,
  getCommonApp,
  getAppTypes
};
/**
 * 应用信息表对象类型声明
 */
export interface ObjVO {
  // 主键
  id?: string;
  // 启用(1：开启；0：关闭)
  enable?: number;
  // 类型(1：办公应用；0：业务应用)
  appType?: number;
  // 应用编码
  code?: string;
  // 名称
  name?: string;
  // 图标
  icon?: string;
  // 排序
  sort?: number;
  // 跳转链接
  url?: string;
  // 创建人
  createId?: string;
  // 最后修改人
  updateId?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
