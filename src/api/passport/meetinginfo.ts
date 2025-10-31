import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/passport/meetinginfo/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/passport/meetinginfo", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/passport/meetinginfo/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/passport/meetinginfo/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/passport/meetinginfo", {
    data: obj
  });
}
export { getPage, addObj, getObj, delObj, putObj };
/**
 * 会议信息表对象类型声明
 */
export interface ObjVO {
  // 主键
  id?: string;
  // 会议编号
  meetingCode?: string;
  // 来源系统编码
  systemCode?: string;
  // 来源系统名称
  systemName?: string;
  // 会议标题
  title?: string;
  // 会议内容
  content?: string;
  // 优先级：0-普通 1-重要 2-紧急
  priority?: number;
  // 会议类型：1-线下会议 2-视频会议 3-电话会议
  meetingType?: number;
  // 会议日期
  startDate?: Date;
  // 开始时间
  startTime?: string;
  // 结束时间
  endTime?: string;
  // 会议地点
  location?: string;
  // 线上会议链接
  onlineUrl?: string;
  // 会议室编码
  roomCode?: string;
  // 状态：0-未开始 1-进行中 2-已结束 3-已取消
  status?: number;
  /** 预留其他字段 */
  [key: string]: any;
}
