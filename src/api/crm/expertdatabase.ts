/*
 * @Author: vic
 * @Date: 2025-08-19 11:39:46
 * @LastEditors: vic
 * @LastEditTime: 2025-08-20 16:24:27
 * @Description:
 */
import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/crm/expertdatabase/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/crm/expertdatabase", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/crm/expertdatabase/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/crm/expertdatabase/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/crm/expertdatabase", {
    data: obj
  });
}

// 新增：下载模板
function downloadTemplate() {
  return http.request<Blob>("get", "/crm/expertdatabase/download-template", {
    responseType: "blob"
  });
}

// 新增：文件导入
function importFile(file: File) {
  const formData = new FormData();
  formData.append("file", file);
  return http.request<RespVO>("post", "/crm/expertdatabase/upload", {
    data: formData,
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
}

export { getPage, addObj, getObj, delObj, putObj, downloadTemplate, importFile };
/**
 * CRM专家库表对象类型声明
 */
export interface ObjVO {
  // 专家ID
  id?: string;
  // 专家姓名
  expertName?: string;
  // 工作单位
  workUnit?: string;
  // 职务
  position?: string;
  // 手机号码
  phone?: string;
  // 研究方向
  researchDirection?: string;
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
