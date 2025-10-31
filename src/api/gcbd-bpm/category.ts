import { http } from "@/utils/http";

function getPage(query?: PageVO) {
  return http.request<ObjVO>("get", "/bpm/bpmCategory/tree", {
    params: query
  });
}
function addObj(obj: string) {
  return http.request<RespVO>("post", "/bpm/bpmCategory/create", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/bpm/bpmcategory/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/bpm/bpmCategory/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/bpm/bpmCategory", {
    data: obj
  });
}
export { getPage, addObj, getObj, delObj, putObj };
/**
 * BPM 流程分类对象类型声明
 */
export interface ObjVO {
  /** 分类编号 */
  id?: string;
  /** 分类名 */
  name?: string;
  /** 分类标志 */
  code?: string;
  /** 分类描述 */
  description?: string;
  /** 分类状态 */
  status?: number;
  /** 分类排序 */
  sort?: number;
  /** 创建者 */
  creator?: string;
  /** 更新者 */
  updater?: string;
  /** 是否删除 */
  deleted?: boolean;
  /** 预留其他字段 */
  [key: string]: any;
}