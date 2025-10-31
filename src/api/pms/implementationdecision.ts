import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/pms/implementationdecision/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/pms/implementationdecision", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/pms/implementationdecision/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/pms/implementationdecision/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/pms/implementationdecision", {
    data: obj
  });
}
export { getPage, addObj, getObj, delObj, putObj };
/**
 * 项目实施决策对象类型声明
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
  // 项目预算（万元）
  projectBudget?: number;
  // 项目概况
  projectDescription?: string;
  // 基本情况
  basicInfo?: string;
  // 用户单位
  companyId?: string;
  // 联系人
  contactPerson?: string;
  // 联系方式
  contactPhone?: string;
  // 审核状态
  approvalStatus?: string;
  // 审核提交时间
  submitTime?: Date;
  // 审核通过时间
  approvalTime?: Date;
  // 机构ID
  organId?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
