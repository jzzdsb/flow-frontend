import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/passport/reportstatistics/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/passport/reportstatistics", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/passport/reportstatistics/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/passport/reportstatistics/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/passport/reportstatistics", {
    data: obj
  });
}
export { getPage, addObj, getObj, delObj, putObj };
/**
 * ${tableRemark}对象类型声明
 */
export interface ObjVO {
  // $column.columnRemark
  id?: string;
  // 系统名称
  systemName?: string;
  // 表名
  tableName?: string;
  // 填报字段
  reportFields?: string;
  // 填报企业
  enterpriseName?: string;
  // 填报时间
  reportTime?: Date;
  // 填报条数
  reportCount?: number;
  // 操作类型
  operationType?: string;
  // 所有字段
  allFields?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
