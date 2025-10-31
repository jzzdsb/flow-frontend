/*
 * @Author: vic
 * @Date: 2025-08-08 15:29:01
 * @LastEditors: vic
 * @LastEditTime: 2025-10-16 10:15:59
 * @Description:
 */
import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/crm/customerinfo/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/crm/customerinfo", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/crm/customerinfo/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/crm/customerinfo/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/crm/customerinfo", {
    data: obj
  });
}

// 新增：下载导入模板
function downloadTemplate() {
  return http.request<Blob>("get", "/upms/attachFiles/download/byName?systemName=crm&fileName=客户信息上传模版.xlsx", {
    responseType: "blob"
  });
}

// 新增：文件导入
function importFile(file: File) {
  const formData = new FormData();
  formData.append("file", file);
  return http.request<RespVO>("post", "/crm/customerinfo/upload", {
    data: formData,
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
}
// 新增：获取客户画像
function getCustomerProfile(customerId: string) {
  return http.request<RespVO>("get", `/crm/customerinfo/customer-profile/${customerId}`);
}
export { getPage, addObj, getObj, delObj, putObj, downloadTemplate, importFile, getCustomerProfile };
/**
 * CRM客户信息表对象类型声明
 */
export interface ObjVO {
  // ID
  id?: string;
  // 客户名称
  customerName?: string;
  // 性别（0-未知；1-男；2-女）
  gender?: number;
  // 生日
  birthday?: Date;
  // 手机号码
  phone?: string;
  // 微信号
  wechat?: string;
  // 电子邮箱
  email?: string;
  // 地址
  address?: string;
  // 公司id
  companyId?: string;
  // 部门
  department?: string;
  // 职位
  position?: string;
  // 客户类型（字典管理，例如：潜在客户、意向客户、成交客户）
  customerType?: string;
  // 客户级别（字典管理，例如：VIP、普通）
  customerLevel?: string;
  // 客户来源（字典管理，例如：线上推广、线下活动、朋友推荐）
  customerSource?: string;
  // 所属销售/负责人ID
  ownerUserId?: number;
  // 最后跟进时间
  lastFollowUpTime?: Date;
  // 最后跟进内容
  lastFollowUpContent?: string;
  // 备注
  remark?: string;
  // 创建者ID
  creatorId?: number;
  // 更新者ID
  updaterId?: number;
  /** 预留其他字段 */
  [key: string]: any;
}
