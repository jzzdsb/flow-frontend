import { http } from "@/utils/http";

// 查
function getPage(type: number) {
  return http.request<RespVO>("get", "/bpm/formCategory/tree/" + type)
}
// 增
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/bpm/formCategory/create", {
    data: obj
  });
}
// 详情
function getObj(id: string) {
  return http.request<ObjVO>("get", "/bpm/bpmformcategory/" + id);
}
// 删
function delObj(query: ObjVO) {
  return http.request<RespVO>("delete", "/bpm/formCategory/delete", {params: query});
}
// 改
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/bpm/formCategory/update", {
    data: obj
  });
}
export { getPage, addObj, getObj, delObj, putObj };
/**
 * BPM 表单分类表对象类型声明
 */
export interface ObjVO {
  /** 分类id */
  id?: string;
  /** 分类名称 */
  name?: string;
  /** 父分类ID */
  parentId?: string;
  /** 排序 */
  sort?: number;
  /** 备注 */
  remark?: string;
  /*类别*/ 
  type?: number;
  /** 预留其他字段 */
  [key: string]: any;
}