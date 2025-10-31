import { http } from "@/utils/http";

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
export { getPage, addObj, getObj, delObj, putObj };
/**
 * 系统消息表对象类型声明
 */
export interface ObjVO {
  // 主键
  id?: string;
  // 消息编号
  messageCode?: string;
  // 消息标题
  messageTitle?: string;
  // 消息详情
  messageContent?: string;
  // 消息类型 1-系统通知
  messageType?: number;
  // 当前状态：0-未读 1-已读
  status?: number;
  // 创建人
  createId?: string;
  // 修改人
  updateId?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
