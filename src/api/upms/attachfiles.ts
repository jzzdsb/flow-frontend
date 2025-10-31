/*
 * @Author: vic
 * @Date: 2025-08-08 15:29:01
 * @LastEditors: vic
 * @LastEditTime: 2025-08-19 15:54:16
 * @Description:
 */
import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/upms/attachFiles/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/upms/attachFiles", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/upms/attachFiles/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/upms/attachFiles/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/upms/attachFiles", {
    data: obj
  });
}

// 修改：文件导入，支持传递文件类型
function importFile(file: File, fileType?: string, description?: string) {
  const formData = new FormData();
  formData.append("file", file);
  if (fileType) {
    formData.append("type", fileType);
  }
  if (description) {
    formData.append("description", description);
  }
  return http.request<RespVO>("post", "/upms/attachFiles/upload?systemName=crm&dir=base/", {
    data: formData,
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
}
// 修复：文件下载
function downloadFile(id: string) {
  return http.request<Blob>("get", "/upms/attachFiles/download/" + id + "?systemName=crm", {
    responseType: "blob"
  });
}

// 获取附件类型字典数据
function getAttachfileTypeDict() {
  return http.request<any>("get", "/upms/dict/type/attachfile_type");
}

// 新增：根据文件ID列表获取文件信息
function getListByIds(ids: string) {
  // 将逗号分隔的字符串转换为数组
  const idsArray = ids.split(',');
  return http.request<any>("get", "/upms/attachFiles/listbyIds", {
    params: {
      ids: idsArray + ''  // 传递数组格式，后端期望接收List类型
    },
  });
}

// 新增：获取文件预览URL
function getFilePreviewUrl(id: string) {
  return http.request<string>("get", "/upms/attachFiles/preview/" + id + "?systemName=crm");
}

export { getPage, addObj, getObj, delObj, putObj, importFile, downloadFile, getAttachfileTypeDict, getListByIds, getFilePreviewUrl };
/**
 * 附件表对象类型声明
 */
export interface ObjVO {
  // PK
  id?: string;
  // 关联id
  associationId?: string;
  // 文件名
  name?: string;
  // 文件路径
  path?: string;
  // 文件类型
  type?: string;
  // 文件大小
  size?: number;
  // $column.columnRemark
  systemName?: string;
  // 创建人
  createId?: string;
  // 最后修改人
  updateId?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
