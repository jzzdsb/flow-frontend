import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/bpm/process-listener/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/bpm/process-listener/create", {
    data: obj
  });
}
function getObj(params: ObjVO) {
  return http.request<ObjVO>("get", "/bpm/process-listener/get", {params});
}
function delObj(params: ObjVO) {
  return http.request<RespVO>("delete", "/bpm/process-listener/delete", {params});
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/bpm/process-listener/update", {
    data: obj
  });
}
export { getPage, addObj, getObj, delObj, putObj };
/**
 * BPM 流程监听器表对象类型声明
 */
export interface ObjVO {
  /** ${column.columnRemark} */
  id?: string;
  /** ${column.columnRemark} */
  name?: string;
  /** ${column.columnRemark} */
  type?: string;
  /** ${column.columnRemark} */
  status?: number;
  /** ${column.columnRemark} */
  event?: string;
  /** ${column.columnRemark} */
  valueType?: string;
  /** ${column.columnRemark} */
  value?: string;
  /** ${column.columnRemark} */
  creator?: string;
  /** ${column.columnRemark} */
  updater?: string;
  /** ${column.columnRemark} */
  deleted?: string;
  /** 预留其他字段 */
  [key: string]: any;
}