import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/pms/pmproject/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/pms/pmproject", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/pms/pmproject/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/pms/pmproject/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/pms/pmproject", {
    data: obj
  });
}
export { getPage, addObj, getObj, delObj, putObj };
/**
 * 项目立项对象类型声明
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
  // 项目预立项ID
  pmPreProjectId?: string;
  // 是否特殊管控项目
  specialControl?: string;
  // 项目预计投资金额（元）
  estimatedInvestment?: number;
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
