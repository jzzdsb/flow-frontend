import { http } from "@/utils/http";

// 查询
function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/bpm/form/page", {
    params: query
  });
}

// 新增
function addObj(obj: string) {
  return http.request<RespVO>("post", "/bpm/form", {
    data: obj
  });
}

// 详情
function getObj(id: string) {
  return http.request<ObjVO>("get", "/bpm/form/" + id);
}

// 删除
function delObj(id: string) {
  return http.request<RespVO>("delete", "/bpm/form/" + id);
}

// 编辑
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/bpm/form", {
    data: obj
  });
}

export { getPage, addObj, getObj, delObj, putObj };
/**
 * BPM 表单定义表对象类型声明
 */
export interface ObjVO {
  /** PK */
  id?: string;
  /** 表单名 */
  name?: string;
  /** 表单分类id */
  formCategoryId?: string;
  /** 状态：0-关闭；1-开启 */
  status?: string;
  /** 表单的配置 */
  conf?: string;
  /** 表单项的数组 */
  fields?: string;
  /** 备注 */
  remark?: string;
  /** 预留其他字段 */
  [key: string]: any;
}