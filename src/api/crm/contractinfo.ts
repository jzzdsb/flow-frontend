import { http } from "@/utils/http";
import { getToken } from "@/utils/auth";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/crm/contractinfo/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/crm/contractinfo", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/crm/contractinfo/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/crm/contractinfo/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/crm/contractinfo", {
    data: obj
  });
}

// 或者直接在这里定义
function uploadContractFile(data) {
  return http.request<any>(
    "post",
    "/upms/attachFiles/upload",
    { data },
    {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: "Bearer " + getToken().access_token
      }
    }
  );
}

function delContractFile(id: string) {
  return http.request<RespVO>("delete", `/upms/attachFiles/${id}`);
}

function getContractFile(id: string) {
  return http.request<RespVO>("get", `/upms/attachFiles/${id}`);
}

// 新增：文件下载方法
function downloadContractFile(id: string) {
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
      ids: idsArray+'',  // 传递数组格式，后端期望接收List类型
      systemName: systemName
    },
    responseType: "blob"
  });
}

// 新增：获取文件类型字典数据
function getContractFileTypeDict() {
  return http.request<any>("get", "/upms/dict/type/attachfile_type");
}

// 新增：attachmentPaths 文件上传方法
function uploadAttachmentFile(data) {
  return http.request<any>(
    "post",
    "/upms/attachFiles/upload",
    { data },
    {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: "Bearer " + getToken().access_token
      }
    }
  );
}



// 新增：attachmentPaths 文件删除方法
function delAttachmentFile(id: string) {
  return http.request<RespVO>("delete", `/upms/attachFiles/${id}`);
}

// 新增：attachmentPaths 文件获取方法
function getAttachmentFile(id: string) {
  return http.request<RespVO>("get", `/upms/attachFiles/${id}`);
}

// 新增：attachmentPaths 文件下载方法
function downloadAttachmentFile(id: string) {
  return http.request<Blob>("get", "/upms/attachFiles/download/" + id + "?systemName=crm", {
    responseType: "blob"
  });
}

// 新增：获取附件类型字典数据
function getAttachmentFileTypeDict() {
  return http.request<any>("get", "/upms/dict/type/attachfile_type");
}

export {
  getPage,
  addObj,
  getObj,
  delObj,
  putObj,
  uploadContractFile,
  downloadContractFile,
  downloadZip, // 确保导出 downloadZip 方法
  getContractFileTypeDict,
  uploadAttachmentFile,
  delAttachmentFile,
  getAttachmentFile,
  downloadAttachmentFile,
  getAttachmentFileTypeDict
};
/**
 * CRM合同信息表对象类型声明
 */
export interface ObjVO {
  // 合同ID
  id?: string;
  // 合同名称
  contractName?: string;
  // 合同所属部门
  contractDept?: string;
  // 合同类型
  contractType?: string;
  // 合同编号
  contractNumber?: string;
  // 项目编号
  projectNumber?: string;
  // 甲方｜乙方...
  customerInfo?: string;
  // 客户联系人
  contactId?: string;
  // 关联商机ID
  opportunityId?: string;
  // 合同金额(元)
  contractAmount?: number;
  // 付款阶段1｜附件阶段2
  paymentTerms?: string;
  // 合同状态(draft:草稿/pending:待审批/approved:已审批/signed:已签署/executing:执行中/completed:已完成/terminated:已终止/cancelled:已取消)
  contractStatus?: string;
  // 移交市场部日期
  handoverDate?: Date;
  // 采购方式
  procurementMethods?: string;
  // 签署日期
  signDate?: Date;
  // 生效日期
  effectiveDate?: Date;
  // 到期日期
  expiryDate?: Date;
  // 合同内容/条款
  contractContent?: string;
  // 附件信息 - 修改为存储附件ID数组，与 contractinFile 保持一致
  attachmentPaths?: string[];
  // 客户经理
  accountManager?: string;
  // 项目经理
  projectManager?: string;
  // 履约保证金
  performanceBond?: number;
  // 质保期(天)
  warrantyPeriod?: number;
  // 终止原因
  terminationReason?: string;
  // 终止日期
  terminationDate?: Date;
  // 备注
  remark?: string;
  // 创建者ID
  creatorId?: string;
  // 更新者ID
  updaterId?: string;
  /** 预留其他字段 */
  [key: string]: any;
  // 合同文件 - 修改为存储附件ID数组
  contractinFile?: string[];
}
