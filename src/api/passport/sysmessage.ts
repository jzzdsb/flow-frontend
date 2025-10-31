import { http } from "@/utils/http";
import { getToken } from "@/utils/auth";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/passport/sysmessage/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/passport/sysmessage", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/passport/sysmessage/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/passport/sysmessage/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/passport/sysmessage", {
    data: obj
  });
}

function passportDownload(fileId: string | number) {
  return http.request<any>(
    "get",
    `/passport/sysfile/download/${fileId}`,
    {},
    { responseType: "blob" }
  );
}
function passportDownloadZip(param) {
  console.log("passportDownloadZip", param);
  return http.request<any>("get", "/passport/download/zip", param, {
    responseType: "blob"
  });
}
function passportUpload(data) {
  return http.request<any>(
    "post",
    "/passport/sysfile/upload",
    { data },
    {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: "Bearer " + getToken().access_token
      }
    }
  );
}
function delMessageFile(id: string) {
  return http.request<RespVO>("delete", `/upms/attachFiles/${id}`);
}

function getMessageFile(id: string) {
  return http.request<RespVO>("get", `/upms/attachFiles/${id}`);
}
export {
  getPage,
  addObj,
  getObj,
  delObj,
  putObj,
  passportUpload,
  passportDownload,
  delMessageFile,
  getMessageFile,
  passportDownloadZip
};
/**
 * 系统消息表对象类型声明
 */
export interface ObjVO {
  // 主键
  id?: string;
  // 消息编号
  messageCode?: string;
  enterpriseName?: string;
  // 消息标题
  messageTitle?: string;
  // 消息详情
  messageContent?: string;
  // 消息类型 1-系统通知
  messageType?: number;
  fileId?: string;
  // 当前状态：0-未读 1-已读
  status?: number;
  // 创建人
  createId?: string;
  // 修改人
  updateId?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
