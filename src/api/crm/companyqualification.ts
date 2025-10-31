/*
 * @Author: vic
 * @Date: 2025-08-08 15:29:01
 * @LastEditors: vic
 * @LastEditTime: 2025-08-20 10:08:55
 * @Description:
 */
import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/crm/companyqualification/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/crm/companyqualification", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/crm/companyqualification/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/crm/companyqualification/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/crm/companyqualification", {
    data: obj
  });
}
export { getPage, addObj, getObj, delObj, putObj };
/**
 * 公司资质信息表对象类型声明
 */
export interface ObjVO {
  // 主键ID
  id?: string;
  // 公司ID，关联crm_company_info表
  companyId?: string;
  // 序号/编号
  serialNumber?: string;
  // 资质名称
  qualificationName?: string;
  // 资质类型（如：安全生产许可证、建筑业企业资质等）
  qualificationType?: string;
  // 授予单位/颁发机构
  issuingAuthority?: string;
  // 授予日期/颁发日期
  issueDate?: Date;
  // 有效期至（NULL表示长期有效）
  validUntil?: Date;
  // 证书编号
  certificateNumber?: string;
  // 资质等级（如：一级、二级、甲级等）
  qualificationLevel?: string;
  // 经营范围/业务范围
  businessScope?: string;
  // 备注
  remarks?: string;
  // 状态：1-有效，0-无效/过期
  status?: string;
  // 是否删除：0-未删除，1-已删除
  isDeleted?: number;
  // 创建人
  creatorId?: string;
  // 更新人
  updaterId?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
