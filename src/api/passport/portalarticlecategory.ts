import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/passport/portalarticlecategory/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/passport/portalarticlecategory", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/passport/portalarticlecategory/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/passport/portalarticlecategory/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/passport/portalarticlecategory", {
    data: obj
  });
}
export { getPage, addObj, getObj, delObj, putObj };
/**
 * 门户文章分类表对象类型声明
 */
export interface ObjVO {
  // 主键
  id?: string;
  // 排序
  sort?: number;
  // 栏目名称
  name?: string;
  // 栏目类型
  type?: string;
  // 来源1
  source1?: string;
  // 来源2
  source2?: string;
  // 创建人
  createId?: string;
  // 最后修改人
  updateId?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
