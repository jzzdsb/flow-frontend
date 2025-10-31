import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/pms/implementationplan/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/pms/implementationplan", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/pms/implementationplan/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/pms/implementationplan/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/pms/implementationplan", {
    data: obj
  });
}
export { getPage, addObj, getObj, delObj, putObj };
/**
 * 项目实施方案对象类型声明
 */
export interface ObjVO {
  // ID
  id?: string;
  // 创建人ID
  creatorId?: string;
  // 更新人ID
  updaterId?: string;
  // 备注
  remark?: string;
  // 项目ID
  pmProjectId?: string;
  // 是否存在提前实施
  advanceStatus?: string;
  // 项目预算（万元）
  projectBudget?: number;
  // 审核状态
  approvalStatus?: string;
  // 审核提交时间
  submitTime?: Date;
  // 审核通过时间
  approvalTime?: Date;
  // 机构ID
  organId?: string;
  // 提交人ID
  submitBy?: string;
  // 提交人名称
  submitName?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
