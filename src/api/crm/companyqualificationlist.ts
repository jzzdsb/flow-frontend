/*
 * @Author: vic
 * @Date: 2025-08-19 11:03:06
 * @LastEditors: vic
 * @LastEditTime: 2025-08-20 14:58:38
 * @Description:
 */
import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/crm/companyqualificationlist/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/crm/companyqualificationlist", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/crm/companyqualificationlist/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/crm/companyqualificationlist/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/crm/companyqualificationlist", {
    data: obj
  });
}

// 新增：下载导入模板
function downloadTemplate() {
  return http.request<Blob>("get", "/upms/attachFiles/download/byName?systemName=crm&fileName=公司资质上传模版.xlsx", {
    responseType: "blob"
  });
}

// 新增：文件导入
function importFile(file: File) {
  const formData = new FormData();
  formData.append("file", file);
  return http.request<RespVO>("post", "/crm/companyqualificationlist/upload", {
    data: formData,
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
}

export { getPage, addObj, getObj, delObj, putObj, downloadTemplate, importFile };
/**
 * 公司资质列表表对象类型声明
 */
export interface ObjVO {
  // 主键ID
  id?: string;
  // 资质名称
  qualificationName?: string;
  // 资质类型
  qualificationType?: string;
  // 授予单位
  issuingAuthority?: string;
  // 授予日期
  issueDate?: Date;
  // 有效期至（NULL表示长期有效）
  validUntil?: Date;
  // 备注
  remarks?: string;
  // 状态：1-有效，0-无效/过期
  status?: string;
  // 创建人ID
  creatorId?: string;
  // 更新人ID
  updaterId?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
