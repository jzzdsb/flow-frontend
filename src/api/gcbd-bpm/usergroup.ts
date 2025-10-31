import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/bpm/user-group/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/bpm/user-group/create", {
    data: obj
  });
}
function getObj(params: ObjVO) {
  return http.request<ObjVO>("get", "/bpm/user-group/get", {params});
}
function delObj(params: ObjVO) {
  return http.request<RespVO>("delete", "/bpm/user-group/delete", {params});
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/bpm/user-group/update", {
    data: obj
  });
}
// 用户组精简列表
function getUserList() {
  return http.request<ObjVO>("get", "/bpm/bpm/user-group/simple-list");
}

export { getPage, addObj, getObj, delObj, putObj, getUserList };
/**
 * BPM 用户组表对象类型声明
 */
export interface ObjVO {
  /** ${column.columnRemark} */
  id?: string;
  /** ${column.columnRemark} */
  name?: string;
  /** ${column.columnRemark} */
  description?: string;
  /** ${column.columnRemark} */
  userIds?: string;
  /** ${column.columnRemark} */
  status?: number;
  /** ${column.columnRemark} */
  creator?: string;
  /** ${column.columnRemark} */
  updater?: string;
  /** 预留其他字段 */
  [key: string]: any;
}