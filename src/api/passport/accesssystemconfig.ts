import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/passport/accesssystemconfig/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/passport/accesssystemconfig", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/passport/accesssystemconfig/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/passport/accesssystemconfig/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/passport/accesssystemconfig", {
    data: obj
  });
}
export { getPage, addObj, getObj, delObj, putObj };
/**
 * 接入系统配置表对象类型声明
 */
export interface ObjVO {
  // 主键
  id?: string;
  // 系统编码
  systemCode?: string;
  // 系统名称
  systemName?: string;
  // 系统类型：1-预警 2-通知
  systemType?: number;
  // API接口地址
  apiUrl?: string;
  // API版本
  apiVersion?: string;
  // 认证Token
  token?: string;
  // 加密密钥
  secretKey?: string;
  // 通知方式：1-接口 2-消息队列
  notifyType?: number;
  // 重试次数
  retryTimes?: number;
  // 超时时间(毫秒)
  timeout?: number;
  // 状态：0-禁用 1-启用
  status?: number;
  // 系统描述
  description?: string;
  // 联系人
  contactName?: string;
  // 联系电话
  contactPhone?: string;
  // 联系邮箱
  contactEmail?: string;
  // 创建人
  createId?: string;
  // 最后修改人
  updateId?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
