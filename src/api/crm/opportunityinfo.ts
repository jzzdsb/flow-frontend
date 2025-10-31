/*
 * @Author: vic
 * @Date: 2025-08-15 17:04:58
 * @LastEditors: vic
 * @LastEditTime: 2025-10-20 10:38:31
 * @Description:
 */
import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/crm/opportunityinfo/page", {
    params: query
  });
}
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/crm/opportunityinfo", {
    data: obj
  });
}
function getObj(id: string) {
  return http.request<ObjVO>("get", "/crm/opportunityinfo/" + id);
}
function delObj(id: string) {
  return http.request<RespVO>("delete", "/crm/opportunityinfo/" + id);
}
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/crm/opportunityinfo", {
    data: obj
  });
}

// 新增：下载导入模板
function downloadTemplate() {
  return http.request<Blob>(
    "get",
    "/upms/attachFiles/download/byName?systemName=crm&fileName=商机信息上传模板.xlsx",
    {
      responseType: "blob"
    }
  );
}

// 新增：文件导入
function importFile(file: File) {
  const formData = new FormData();
  formData.append("file", file);
  return http.request<RespVO>("post", "/crm/opportunityinfo/upload", {
    data: formData,
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
}

// 新增：校验商机名称是否重复（编辑模式带 excludeId）
function checkName(params: { name: string; excludeId?: string }) {
  return http.request<number | boolean>("get", "/crm/opportunityinfo/checkName", {
    params
  });
}

export {
  getPage,
  addObj,
  getObj,
  delObj,
  putObj,
  downloadTemplate,
  importFile,
  checkName
};
/**
 * CRM商机信息表对象类型声明
 */
export interface ObjVO {
  // 商机ID
  id?: string;
  // 商机编号（自动生成）
  opportunityCode?: string;
  // 商机填报部门
  reportingDepartment?: string;
  // 填报人ID
  reporterId?: string;
  // 填报人姓名
  reporterName?: string;
  // 用户单位名称（商机出口单位）
  clientUnitName?: string;
  // 项目商机名称
  opportunityName?: string;
  // 商机金额（万元）
  opportunityAmount?: number;
  // 项目类型（建设类、运维类、云服务类、数据服务类、运营类、算力服务类、其他）
  projectType?: string;
  // 资金来源（省级财政资金、市州财政资金、中央资金、自有资金、其他）
  fundingSource?: string;
  // 客户经理
  customerManager?: string;
  // 项目进展（暂未跟进、前期对接阶段、招投标阶段、已开标）
  projectProgress?: string;
  // 跟进情况
  followSituation?: string;
  // 主要竞争对手（公司名称）
  mainCompetitors?: string;
  // 商机分级（确定能够实现、努力能够实现、不确定能够实现）
  opportunityLevel?: string;
  // 是否为跟踪的重点项目（是/否）
  isKeyProject?: string;
  // 具体工作措施
  workMeasures?: string;
  // 需要集团公司支持的相关事项
  groupSupportItems?: string;
  productDetails?: Recordable[];
  // 备注
  remark?: string;
  // 状态(0:停用 1:活跃 2:已关闭)
  status?: string;
  // 流程实例ID
  processInstanceId?: string;
    // 流程模型ID
  processDefinitionKey?: string;
  // 创建人ID
  creatorId?: string;
  // 更新人ID
  updaterId?: string;
  /** 预留其他字段 */
  [key: string]: any;
}
