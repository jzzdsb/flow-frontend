import { http } from "@/utils/http";

// 分页
// function getPage(query: PageVO) {
function getPage(query: string) {
  return http.request<PageRespVO>("post", "/bpm/dynamicTable/page", {
    data: query
  });
}
// 增
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/bpm/dynamicTable/create", {
    data: obj
  });
}
// 查
function getObj(id: string) {
  return http.request<RespVO>("get", "/bpm/dynamicTable/" + id);
}
// 同步
function syncObj(id: string) {
  return http.request<ObjVO>("get", "/bpm/dynamicTable/sync/" + id);
}
// 删
function delObj(id: string) {
  return http.request<RespVO>("delete", "/bpm/dynamicTable/delete/" + id);
}
// 改
function putObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/bpm/dynamicTable/alter", {
    data: obj,
  });
}
export { getPage, addObj, getObj, delObj, putObj, syncObj };
/**
 * BPM 实体表对象类型声明
 */
export interface ObjVO {
  /** 表ID */
  id?: string;
  /** 表名 */
  tableName?: string;
  /** 表描述 */
  tableComment?: string;
  // 表类型
  tableType?: number;
  // 表分类
  tableCategory?: number;
  // 表单风格
  formStyle?: number;
  // 配置情况
  tableConfig?: string;
  // 同步状态
  isSync?: number;
  /** 预留其他字段 */
  [key: string]: any;
}