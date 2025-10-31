import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/crm/customervisittracking/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/crm/customervisittracking", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/crm/customervisittracking/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/crm/customervisittracking/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/crm/customervisittracking", {
    data: obj
  });
}
export { getPage, addObj, getObj, delObj, putObj };
/**
 * CRM客户拜访追踪表对象类型声明
 */
export interface ObjVO {
  // 拜访追踪ID
  id?: string;
  // 追踪名称
  trackingName?: string;
  // 单位名称
  companyId?: string;
  // 客户ID
  customerId?: string;
  // 对接人
  contactId?: string;
  // 反馈内容
  feedbackContent?: string;
  // 状态(0:待拜访/1:拜访中/2:已完成/3:已取消/4:需要跟进)
  status?: string;
  // 职务
  contactPosition?: string;
  // 电话
  contactPhone?: string;
  // 客户等级（字典管理：VIP、重要客户、普通客户、潜在客户）
  customerLevel?: string;
  // 拜访时间
  visitTime?: Date;
  // 问题涉及业务
  businessInvolved?: string;
  // 问题涉及部门
  departmentInvolved?: string;
  // 走访人员(多人时以、分割)
  visitStaff?: string;
  // 备注
  remark?: string;
  // 创建人ID
  creatorId?: string;
  // 更新人ID
  updaterId?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
