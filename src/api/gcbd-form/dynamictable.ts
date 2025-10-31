import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/bpm/dynamicTable/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/bpm/dynamicTable/create", {
    data: obj
  });
}
function getObj(tableName: string) {
  return http.request<ObjVO>("get", "/bpm/dynamicTable/get" + tableName);
}
function delObj(tableName: string) {
  return http.request<RespVO>("delete", "/bpm/dynamicTable/delete/" + tableName);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/bpm/dynamicTable/alter", {
    data: obj.bpmDynamicFields,
    params: obj.tableName
  });
}
export { getPage, addObj, getObj, delObj, putObj };
/**
 * BPM 实体表对象类型声明
 */
export interface ObjVO {
  /** 表ID */
  id?: string;
  /** 表名 */
  tableName?: string;
  /** 表描述 */
  tableDesc?: string;
  /* 更新表内容*/
  bpmDynamicFields?: any
  /** 预留其他字段 */
  [key: string]: any;
}