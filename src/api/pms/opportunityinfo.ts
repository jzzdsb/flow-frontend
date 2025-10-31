import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/pms/opportunityinfo/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/pms/opportunityinfo", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/pms/opportunityinfo/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/pms/opportunityinfo/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/pms/opportunityinfo", {
    data: obj
  });
}
// 商机统计
function getCount() {
  return http.request<Recordable>("get", "/pms/opportunityinfo/count");
}
export { getPage, addObj, getObj, delObj, putObj, getCount };
/**
 * 商机管理对象类型声明
 */
export interface ObjVO {
  // CRM商机ID
  id?: string;
  // 创建人ID
  creatorId?: string;
  // 更新人ID
  updaterId?: string;
  // 备注
  remark?: string;
  // 商机编号（自动生成）
  opportunityCode?: string;
  // 商机填报部门
  reportingDepartment?: string;
  // 填报人ID
  reporterId?: string;
  // 填报人姓名
  reporterName?: string;
  // 用户单位名称（商机出口单位）
  clientUnitName?: string;
  // 项目商机名称
  opportunityName?: string;
  // 商机金额（万元）
  opportunityAmount?: number;
  // 项目类型（建设类、运维类、云服务类、数据服务类、运营类、算力服务类、其他）
  projectType?: string;
  // 资金来源（省级财政资金、市州财政资金、中央资金、自有资金、其他）
  fundingSource?: string;
  // 客户经理
  customerManager?: string;
  // 项目进展（暂未跟进、前期对接阶段、招投标阶段、已开标）
  projectProgress?: string;
  // 跟进情况
  followSituation?: string;
  // 主要竞争对手（公司名称）
  mainCompetitors?: string;
  // 商机分级（确定能够实现、努力能够实现、不确定能够实现）
  opportunityLevel?: string;
  // 是否为跟踪的重点项目（是/否）
  isKeyProject?: string;
  // 具体工作措施
  workMeasures?: string;
  // 需要集团公司支持的相关事项
  groupSupportItems?: string;
  // 状态(0:停用 1:活跃 2:已关闭)
  status?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
