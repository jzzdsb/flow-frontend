import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/crm/customervisitplan/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/crm/customervisitplan", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/crm/customervisitplan/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/crm/customervisitplan/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/crm/customervisitplan", {
    data: obj
  });
}
export { getPage, addObj, getObj, delObj, putObj };
/**
 * CRM客户回访计划表对象类型声明
 */
export interface ObjVO {
  // 回访计划ID
  id?: string;
  // 计划编号
  planCode?: string;
  // 计划名称
  planName?: string;
  // 公司ID
  companyId?: string;
  // 客户ID
  customerId?: string;
  // 联系人ID
  contactId?: string;
  // 回访类型(phone:电话回访/visit:上门回访/email:邮件回访/online:在线回访)
  visitType?: string;
  // 回访目的(satisfaction:满意度调查/maintenance:关系维护/upsell:追加销售/support:技术支持/renewal:续约提醒)
  visitPurpose?: string;
  // 计划回访时间
  plannedDate?: Date;
  // 负责人ID
  ownerUserId?: string;
  // 优先级(high:高/medium:中/low:低)
  priorityLevel?: string;
  // 状态(0:待执行/1:执行中/2:已完成/3:已取消)
  status?: string;
  // 计划描述
  description?: string;
  // 创建人ID
  creatorId?: string;
  // 备注
  remark?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
