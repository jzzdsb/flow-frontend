import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/passport/portalarticleinfo/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/passport/portalarticleinfo", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/passport/portalarticleinfo/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/passport/portalarticleinfo/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/passport/portalarticleinfo", {
    data: obj
  });
}
export { getPage, addObj, getObj, delObj, putObj };
/**
 * 门户文章表对象类型声明
 */
export interface ObjVO {
  // 主键
  id?: string;
  // 发布(1：开启；0：关闭)
  enable?: number;
  // 发布时间
  enableTime?: Date;
  // 文章图片
  picUrl?: string;
  // 发布栏目
  articleCategory?: string;
  // 作者
  authorName?: string;
  // 文章标题
  articleTitle?: string;
  // 文章简介
  articleIntroduction?: string;
  // 文章内容
  articleContent?: string;
  // 引用类型
  originalUrl?: string;
  // 创建人
  createId?: string;
  // 最后修改人
  updateId?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
