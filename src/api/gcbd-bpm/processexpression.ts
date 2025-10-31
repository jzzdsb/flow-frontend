import { http } from "@/utils/http";

function getPage(query?: PageVO) {
  return http.request<PageRespVO>("get", "/bpm/process-expression/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/bpm/process-expression/create", {
    data: obj
  });
}
function getObj(params: ObjVO) {
  return http.request<ObjVO>("get", "/bpm/process-expression/get",{params});
}
function delObj(params: ObjVO) {
  return http.request<RespVO>("delete", "/bpm/process-expression/delete", {params});
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/bpm/process-expression/update", {
    data: obj
  });
}
export { getPage, addObj, getObj, delObj, putObj };
/**
 * BPM 流程表达式表对象类型声明
 */
export interface ObjVO {
  /** ${column.columnRemark} */
  id?: string;
  /** ${column.columnRemark} */
  name?: string;
  /** ${column.columnRemark} */
  status?: number;
  /** ${column.columnRemark} */
  expression?: string;
  /** ${column.columnRemark} */
  creator?: string;
  /** ${column.columnRemark} */
  updater?: string;
  /** ${column.columnRemark} */
  deleted?: string;
  /** 预留其他字段 */
  [key: string]: any;
}