/*
 * @Author: vic
 * @Date: 2025-07-23 14:58:21
 * @LastEditors: vic
 * @LastEditTime: 2025-08-20 10:34:00
 * @Description:
 */
import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/crm/companyinfo/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/crm/companyinfo", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/crm/companyinfo/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/crm/companyinfo/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/crm/companyinfo", {
    data: obj
  });
}

// 新增：下载导入模板
function downloadTemplate() {
  return http.request<Blob>("get", "/upms/attachFiles/download/byName?systemName=crm&fileName=客户概览上传模版.xlsx", {
    responseType: "blob"
  });
}

// 新增：文件导入
function importFile(file: File) {
  const formData = new FormData();
  formData.append("file", file);
  return http.request<RespVO>("post", "/crm/companyinfo/upload", {
    data: formData,
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
}

export { getPage, addObj, getObj, delObj, putObj, downloadTemplate, importFile };
/**
 * CRM公司信息表对象类型声明
 */
export interface ObjVO {
  // ID
  id?: string;
  // 公司名称
  companyName?: string;
  // 行业（字典）
  industry?: string;
  // 公司地址
  address?: string;
  // 备注
  remark?: string;
  // 创建者ID
  creatorId?: string;
  // 更新者ID
  updaterId?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
