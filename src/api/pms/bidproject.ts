import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/pms/bidproject/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/pms/bidproject", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/pms/bidproject/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/pms/bidproject/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/pms/bidproject", {
    data: obj
  });
}
export { getPage, addObj, getObj, delObj, putObj };
/**
 * 项目投标申请对象类型声明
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
  // 申请人ID
  applicantId?: string;
  // 申请人名称
  applicantName?: string;
  // 项目预立项ID
  pmPreProjectId?: string;
  // 采购人ID
  buyerId?: string;
  // 项目中标概率
  winProbability?: string;
  // 报名开始时间
  signupStartTime?: Date;
  // 报名结束时间
  signupEndTime?: Date;
  // 公告发布平台
  announcementPlatform?: string;
  // 代理机构
  agency?: string;
  // 采购报价（元）
  quoteAmount?: number;
  // 采购方式
  procurementMethod?: string;
  // 投标文件递交截止时间
  bidSubmitDeadline?: Date;
  // 开标地点
  bidOpenLocation?: string;
  // 标的总金额（元）
  totalBidAmount?: string;
  // 是否第三方采购
  isThirdPartyProcurement?: number;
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
