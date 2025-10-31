/*
 * @Author: vic
 * @Date: 2025-08-15 17:31:34
 * @LastEditors: vic
 * @LastEditTime: 2025-08-19 14:56:33
 * @Description:
 */
import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/crm/projectbidding/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/crm/projectbidding", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/crm/projectbidding/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/crm/projectbidding/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/crm/projectbidding", {
    data: obj
  });
}

// 新增：文件下载方法
function downloadAttachmentFile(id: string) {
  return http.request<Blob>("get", "/upms/attachFiles/download/" + id + "?systemName=crm", {
    responseType: "blob"
  });
}

//新增批量下载
function downloadZip(ids: string, systemName: string) {
  console.log("downloadZip", { ids, systemName });
  // 将逗号分隔的字符串转换为数组
  const idsArray = ids.split(',');
  return http.request<any>("get", "/upms/attachFiles/download/zip", {
    params: {
      ids: idsArray + '',  // 传递数组格式，后端期望接收List类型
      systemName: systemName
    },
    responseType: "blob"
  });
}

export { getPage, addObj, getObj, delObj, putObj, downloadAttachmentFile, downloadZip };
/**
 * CRM中标信息表对象类型声明
 */
export interface ObjVO {
  // 中标信息ID
  id?: string;
  // 采购人（单位名称）
  purchaserName?: string;
  // 项目名称
  projectName?: string;
  // 标项名称
  bidItemName?: string;
  // 采购方式（单一来源采购、公开招标、竞争性磋商、竞争性谈判、邀请招标、询价、比选、其他）
  procurementMethod?: string;
  // 标书售卖开始时间
  tenderSaleStartTime?: Date;
  // 标书售卖结束时间
  tenderSaleEndTime?: Date;
  // 开标时间
  bidOpeningTime?: Date;
  // 采购限价（万元）
  procurementLimitPrice?: number;
  // 投标报价（万元）
  bidPrice?: number;
  // 公司成本（万元）
  companyCost?: number;
  // 利润空间（万元）
  profitMargin?: number;
  // 中标价格（万元）
  winningPrice?: number;
  // 中标单位
  winningUnit?: string;
  // 中标优惠（万元）
  winningDiscount?: number;
  // 投标需求申请部门（数字政务事业部、运维业务部、企业数字化事业部、市场部、数据事业部、云智事业部）
  bidDepartment?: string;
  // 投标经理
  bidManager?: string;
  // 客户经理
  customerManager?: string;
  // 代理机构
  agencyOrganization?: string;
  // 备注（中标概率、存在风险等）
  remark?: string;
  // 中标服务费（元）
  winningServiceFee?: number;
  // 标书费（元）
  tenderFee?: number;
  // 取得中标通知书时间
  winningNoticeTime?: Date;
  // 中标情况（已中标项目、正在跟进的拟招标项目、即将开标项目、未中标项目、停止投标项目、已投标暂未公布结果）
  bidStatus?: string;
  // 关联商机ID
  opportunityId?: string;
  // 关联合同ID（中标后关联）
  contractId?: string;
  // 投标附件
  bidAttachments?: string[];
  // 创建者ID
  creatorId?: string;
  // 更新者ID
  updaterId?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
