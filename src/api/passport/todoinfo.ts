import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/passport/todoinfo/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/passport/todoinfo", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/passport/todoinfo/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/passport/todoinfo/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/passport/todoinfo", {
    data: obj
  });
}
function getList() {
  return http.request<ObjVO>("get", "/passport/todoinfo/list");
}
function todoListStatus(id) {
  return http.request<ObjVO>("put", "/passport/todoinfo/todoListStatus/" + id);
}

export { getPage, addObj, getObj, delObj, putObj, getList, todoListStatus };
/**
 * 待办事项表对象类型声明
 */
export interface ObjVO {
  // 主键
  id?: string;
  // 待办编号
  todoCode?: string;
  // 来源系统编码
  systemCode?: string;
  // 来源系统名称
  systemName?: string;
  // 待办标题
  title?: string;
  // 待办内容
  content?: string;
  // 优先级：0-普通 1-重要 2-紧急
  priority?: number;
  // 状态：0-待处理 1-处理中 2-已完成 3-已取消 4-过期未处理
  status?: number;
  // 处理人信息
  todoAssignee?: any;
  // 过期时间
  expireTime?: Date;
  // 创建人
  createId?: string;
  // 最后修改人
  updateId?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
