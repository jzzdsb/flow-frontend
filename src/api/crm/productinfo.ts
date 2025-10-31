/*
 * @Author: vic
 * @Date: 2025-07-15 10:42:56
 * @LastEditors: vic
 * @LastEditTime: 2025-07-29 15:42:26
 * @Description:
 */
import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/crm/productinfo/page", {
    params: query
  });
}

// 添加 list 接口
function getList(query?: any) {
  return http.request<ObjVO[]>("get", "/crm/productinfo/list", {
    params: query
  });
}

function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/crm/productinfo", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/crm/productinfo/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/crm/productinfo/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/crm/productinfo", {
    data: obj
  });
}

// 新增：下载导入模板
function downloadTemplate() {
  return http.request<Blob>("get", "/upms/attachFiles/download/byName?systemName=crm&fileName=产品信息模板.xlsx", {
    responseType: "blob"
  });
}

// 新增：文件导入
function importFile(file: File) {
  const formData = new FormData();
  formData.append("file", file);
  return http.request<RespVO>("post", "/crm/productinfo/upload", {
    data: formData,
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
}

export { getPage, getList, addObj, getObj, delObj, putObj, downloadTemplate, importFile };
/**
 * CRM产品信息表对象类型声明
 */
export interface ObjVO {
  // 产品ID
  id?: string;
  // 产品编码
  productCode?: string;
  // 产品名称
  productName?: string;
  // 产品类型
  productType?: string;
  // 标准价格
  standardPrice?: number;
  // 成本价格
  costPrice?: number;
  // 最低价格
  minPrice?: number;
  // 货币类型
  currency?: string;
  // 产品状态(0:停用 1:启用)
  productStatus?: string;
  // 维护期(月)
  warrantyPeriod?: number;
  // 产品描述
  description?: string;
  // 产品URL
  imageUrl?: string;
  // 附件id
  attachmentUrls?: string;
  // 排序
  sortOrder?: number;
  // 创建人ID
  creatorId?: string;
  // 负责人ID
  ownerUserId?: string;
  // 备注
  remark?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
