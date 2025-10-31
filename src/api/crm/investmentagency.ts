/*
 * @Author: vic
 * @Date: 2025-08-19 11:54:32
 * @LastEditors: vic
 * @LastEditTime: 2025-08-20 15:39:17
 * @Description:
 */
import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/crm/investmentagency/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/crm/investmentagency", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/crm/investmentagency/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/crm/investmentagency/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/crm/investmentagency", {
    data: obj
  });
}

// 新增：下载导入模板
function downloadTemplate() {
  return http.request<Blob>("get", "/upms/attachFiles/download/byName?systemName=crm&fileName=招商代理机构上传模板.xlsx", {
    responseType: "blob"
  });
}

// 新增：文件导入
function importFile(file: File) {
  const formData = new FormData();
  formData.append("file", file);
  return http.request<RespVO>("post", "/crm/investmentagency/upload", {
    data: formData,
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
}

export { getPage, addObj, getObj, delObj, putObj, downloadTemplate, importFile };
/**
 * CRM招商代理机构库表对象类型声明
 */
export interface ObjVO {
  // 机构ID
  id?: string;
  // 机构名称
  agencyName?: string;
  // 机构地址
  address?: string;
  // 联系人
  contactPerson?: string;
  // 联系电话
  contactPhone?: string;
  // 联系邮箱
  contactEmail?: string;
  // 状态：1-有效，0-无效
  status?: string;
  // 备注
  remark?: string;
  // 创建人ID
  creatorId?: string;
  // 更新人ID
  updaterId?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
