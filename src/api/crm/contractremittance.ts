import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/crm/contractremittance/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/crm/contractremittance", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/crm/contractremittance/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/crm/contractremittance/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/crm/contractremittance", {
    data: obj
  });
}
export { getPage, addObj, getObj, delObj, putObj };
/**
 * CRM合同汇款表对象类型声明
 */
export interface ObjVO {
  // 主键ID
  id?: string;
  // 汇款单号
  remittanceNo?: string;
  // 合同
  contractId?: string;
  // 客户
  customerId?: string;
  // 汇款金额
  remittanceAmount?: number;
  // 汇款类型：1-预付款，2-进度款，3-尾款，4-其他
  remittanceType?: number;
  // 付款方式：1-银行转账，2-现金，3-支票，4-承兑汇票，5-其他
  paymentMethod?: number;
  // 汇款日期
  remittanceDate?: Date;
  // 预计到账日期
  expectedArrivalDate?: Date;
  // 实际到账日期
  actualArrivalDate?: Date;
  // 汇款状态：1-待汇款，2-已汇款，3-已到账，4-汇款失败，5-已退回
  remittanceStatus?: number;
  // 汇款人姓名
  remitterName?: string;
  // 汇款账户
  remitterAccount?: string;
  // 汇款银行
  remitterBank?: string;
  // 收款人姓名
  receiverName?: string;
  // 收款账户
  receiverAccount?: string;
  // 收款银行
  receiverBank?: string;
  // 交易流水号
  transactionReference?: string;
  // 手续费
  handlingFee?: number;
  // 汇率（外币汇款时使用）
  exchangeRate?: number;
  // 币种
  currency?: string;
  // 汇款用途
  remittancePurpose?: string;
  // 备注
  remark?: string;
  // 附件ID列表，逗号分隔
  attachmentIds?: string;
  // 创建人ID
  creatorId?: string;
  // 更新人ID
  updaterId?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
