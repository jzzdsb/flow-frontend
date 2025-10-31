import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/pms/reserveprojectpool/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/pms/reserveprojectpool", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/pms/reserveprojectpool/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/pms/reserveprojectpool/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/pms/reserveprojectpool", {
    data: obj
  });
}
// 统计
function getCount() {
  return http.request<RespVO>("get", "/pms/reserveprojectpool/count");
}
export { getPage, addObj, getObj, delObj, putObj, getCount };
/**
 * 项目储备库对象类型声明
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
  // 储备项目名称
  reserveProjectName?: string;
  // 储备项目编码
  reserveProjectCode?: string;
  // 负责部门ID
  responsibleDeptId?: string;
  // 负责部门名称
  responsibleDeptName?: string;
  // 负责人ID
  ownerId?: string;
  // 负责人名称
  ownerName?: string;
  // 项目来源
  reserveProjectSource?: string;
  // 用户单位
  companyId?: string;
  // 项目性质
  reserveProjectNature?: string;
  // 优先级
  priority?: string;
  // 计划开工时间
  planStartTime?: Date;
  // 计划完成时间
  planEndTime?: Date;
  // 项目类别
  reserveProjectCategory?: string;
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
