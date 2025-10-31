import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/upms/tree/page", {
    params: query
  });
}

function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/upms/tree", {
    data: obj
  });
}

function getObj(id: string) {
  return http.request<ObjVO>("get", "/upms/tree/" + id);
}

function delObj(id: string) {
  return http.request<RespVO>("delete", "/upms/tree/" + id);
}

function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/upms/tree", {
    data: obj
  });
}

export { getPage, addObj, getObj, delObj, putObj };

/**
 * 分类树表对象类型声明
 */
export interface ObjVO {
  // 主键ID
  id?: string;
  // 父级id
  parentId?: string;
  // 数据值
  value?: string;
  // 标签名
  label?: string;
  // 类别：可以在字典中配置
  type?: string;
  // 排序号
  sort?: number;
  // 名称
  remark?: string;
  // 创建人
  createId?: string;
  // 修改人
  updateId?: string;

  /** 预留其他字段 */
  [key: string]: any;
}
