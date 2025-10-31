import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/pms/pmpreproject/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/pms/pmpreproject", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/pms/pmpreproject/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/pms/pmpreproject/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/pms/pmpreproject", {
    data: obj
  });
}
function getCount() {
  return http.request<RespVO>("get", "/pms/pmpreproject/count");
}
export { getPage, addObj, getObj, delObj, putObj, getCount };
/**
 * 项目预立项对象类型声明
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
  // 项目名称
  projectName?: string;
  // 项目编码
  projectCode?: string;
  // 负责部门ID
  responsibleDeptId?: string;
  // 负责部门名称
  responsibleDeptName?: string;
  // 项目经理ID
  projectManagerId?: string;
  // 项目经理名称
  projectManagerName?: string;
  // 资金来源
  fundingSource?: string;
  // 资金估算
  budgetEstimate?: number;
  // 项目级别
  projectLevel?: string;
  // 涉密情况
  confidential?: string;
  // 用户单位
  companyId?: string;
  // 预立项时间
  preApprovalTime?: string;
  // 计划交付时间
  planDeliveryTime?: string;
  // 项目类别
  projectCategory?: string;
  // 关联商机/储备项目
  opportunityOrReserveId?: string;
  // 项目概况
  projectDescription?: string;
  // 立项依据
  justification?: string;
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
