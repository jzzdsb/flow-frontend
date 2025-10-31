import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/passport/permessage/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/passport/permessage", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/passport/permessage/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/passport/permessage/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/passport/permessage", {
    data: obj
  });
}
export { getPage, addObj, getObj, delObj, putObj };
/**
 * 个人消息表对象类型声明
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
  // 消息接受人
  messageProcessor?: string;
  // 消息类型 1-应用通知 2-待办消息 3-预警信息
  messageType?: number;
  // 当前状态：0-未读 1-已读
  status?: number;
  // 跳转链接
  url?: string;
  // 创建人
  createId?: string;
  // 修改人
  updateId?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
