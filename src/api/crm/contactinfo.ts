import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/crm/contactinfo/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/crm/contactinfo", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/crm/contactinfo/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/crm/contactinfo/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/crm/contactinfo", {
    data: obj
  });
}
export { getPage, addObj, getObj, delObj, putObj };
/**
 * CRM联系人信息表对象类型声明
 */
export interface ObjVO {
  // ID
  id?: string;
  // 关联客户
  customerId?: string;
  // 关联公司
  companyId?: string;
  // 联系人姓名
  contactName?: string;
  // 性别（0-未知；1-男；2-女）
  gender?: number;
  // 手机号码
  phone?: string;
  // 电子邮箱
  email?: string;
  // 部门
  department?: string;
  // 职位
  position?: string;
  // 是否为主要联系人（1-是；0-否）
  isPrimary?: string;
  // 备注
  remark?: string;
  // 创建者ID
  creatorId?: number;
  // 更新者ID
  updaterId?: number;
  // 负责人ID（用户ID）
  ownerUserId?: number;
  // 是否特别关注（1-是；0-否）
  isSpecialAttention?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
