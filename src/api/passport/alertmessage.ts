import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/ai/warningriskaccess/page", {
    params: query
  });
}
/* 预警分类饼图 */
function ratio(query) {
  return http.request<RespVO>("get", "/ai/warningriskaccess/ratio", {
    params: query
  });
}
function matterCount(query) {
  return http.request<RespVO>("get", "/ai/warningriskaccess/matter/count", {
    params: query
  });
}
/* 预警分类字典 */
function category() {
  return http.request<RespVO>("get", "/upms/dict/type/warning_category");
}
/* 预警事项字典 */
function matter() {
  return http.request<RespVO>("get", "/upms/dict/type/warning_matter");
}
export { getPage, ratio, category, matter, matterCount };
/**
 * 预警信息表，用于存储各类预警信息对象类型声明
 */

export interface ObjVO {
  // $column.columnRemark
  id?: number;
  // 预警级别：红色预警、橙色预警、黄色预警、蓝色预警
  warningLevel?: string;
  // 风险类型
  riskType?: string;
  // 所属企业
  orgId?: string;
  // 所属国资集团
  gzOrgId?: string;
  // 风险预警事项
  riskMatter?: string;
  // 风险描述
  riskContent?: string;
  // 预警时间
  warningTime?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
