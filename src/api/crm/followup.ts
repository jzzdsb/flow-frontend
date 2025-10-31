/*
 * @Author: vic
 * @Date: 2025-07-15 16:27:38
 * @LastEditors: vic
 * @LastEditTime: 2025-08-21 13:56:32
 * @Description:
 */
import { http } from "@/utils/http";

// 获取跟进记录列表
function getFollowUpPage(query: any) {
  return http.request<any>("get", "/crm/opportunityfollowlog/list", {
    params: query
  });
}

// 添加跟进记录
function addFollowUp(obj: FollowUpVO) {
  return http.request<RespVO>("post", "/crm/opportunityfollowlog", {
    data: obj
  });
}

// 获取单个跟进记录
function getFollowUp(id: string) {
  return http.request<FollowUpVO>("get", "/crm/opportunityfollowlog/" + id);
}

// 更新跟进记录
function putFollowUp(obj: FollowUpVO) {
  return http.request<RespVO>("put", "/crm/opportunityfollowlog", {
    data: obj
  });
}

// 删除跟进记录
function delFollowUp(id: string) {
  return http.request<RespVO>("delete", "/crm/opportunityfollowlog/" + id);
}

// 获取跟进方式字典数据
function getFollowTypeDict() {
  return http.request<any>("get", "/upms/dict/type/follow_type");
}

// 获取用户列表（跟进人）
function getUserList() {
  return http.request<any>("get", "/upms/user/tree");
}

export { getFollowUpPage, addFollowUp, getFollowUp, putFollowUp, delFollowUp, getFollowTypeDict, getUserList };

/**
 * 跟进记录对象类型声明
 */
export interface FollowUpVO {
  // 跟进ID
  id?: string;
  // 商机ID
  opportunityId?: string;
  // 跟进内容
  followContent?: string;
  // 跟进类型（字典值）
  followType?: string;
  // 跟进结果
  followResult?: string;
  // 客户反馈
  customerFeedback?: string;
  // 下次跟进日期
  nextFollowDate?: string;
  // 联系人
  contactPerson?: string;
  // 跟进人ID
  followerId?: string;
  // 创建时间
  createTime?: string;
  // 更新时间
  updateTime?: string;
  /** 预留其他字段 */
  [key: string]: any;
}

/**
 * 字典数据类型
 */
export interface DictDataVO {
  label: string;
  value: string;
  [key: string]: any;
}

/**
 * 用户数据类型
 */
export interface UserVO {
  id: string;
  parentId?: string;
  sort?: string | null;
  username: string;
  name: string;
  phone?: string;
  email?: string;
  organId?: string;
  organName?: string | null;
  lockFlag?: string;
  createTime?: string;
  updateTime?: string;
  children?: UserVO[];
  [key: string]: any;
}

/**
 * 联系人数据类型
 */
export interface ContactVO {
  id: string;
  customerId?: string;
  companyId?: string;
  contactName: string;
  gender?: string;
  phone?: string;
  email?: string;
  department?: string;
  position?: string;
  isPrimary?: string;
  remark?: string;
  creatorId?: string;
  createTime?: string;
  updaterId?: string;
  updateTime?: string;
  delFlag?: number;
  ownerUserId?: string;
  isSpecialAttention?: string;
  params?: any;
  [key: string]: any;
}
