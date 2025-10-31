import { http } from "@/utils/http";


export type ProcessDefinitionVO = {
  id: string
  version: number
  deploymentTIme: string
  suspensionState: number
  formType?: number
}

// export type ModelVO = {
//   id: number
//   formName: string
//   key: string
//   name: string
//   description: string
//   category: string
//   formType: number
//   formId: number
//   formCustomCreatePath: string
//   formCustomViewPath: string
//   processDefinition: ProcessDefinitionVO
//   status: number
//   remark: string
//   createTime: string
//   bpmnXml: string
// }
export type ModelVO = {
    id?: string
    rev?: number | undefined
    name?: string
    key?: string
    category?: string
    createTime?: string
    lastUpdateTime?: Date
    version?: string | undefined
    metaInfo?: string | undefined
    bpmnXml?: string
    deploymentId?: string | undefined
    editorSourceValueId?: string | undefined
    editorSourceExtraValueId?: string | undefined
    tenantId?: string
    suspensionState?: string | undefined
    processDefinitionId?: string | undefined
}

// 分页
function getPage(query: PageVO) {
  return http.request<RespVO>("get", "/bpm/bpmModel/page", {
    params: query
  });
}
// 增
function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/bpm/bpmModel", {
    data: obj
  });
}
// 查
function getObj(id: string) {
  return http.request<ObjVO>("get", "/bpm/bpmModel/" + id);
}
// 删
function delObj(id: string) {
  return http.request<RespVO>("delete", "/bpm/bpmModel/" + id);
}
// 改
function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/bpm/bpmModel", {
    data: obj
  });
}
// 激活
function activeObj(id: string) {
  return http.request<RespVO>("post", "/bpm/bpmModel/activate/" + id);
}
// 挂起
function suspendObj(id: string) {
  return http.request<RespVO>("post", "/bpm/bpmModel/suspend/" + id);
}
// 部署发布
function deployObj(id: string) {
  return http.request<RespVO>("post", "/bpm/bpmModel/deploy/" + id);
}
// 历史版本
function historyObj(id: string) {
  return http.request<ObjVO>("get", "/bpm/bpmModel/history/" + id);
}


export { getPage, addObj, getObj, delObj, putObj, activeObj, deployObj, historyObj, suspendObj };
/**
 * 对象类型声明
 */
export interface ObjVO {
  /**  */
  id?: string;
  /**  */
  rev?: number;
  /**  */
  name?: string;
  /**  */
  key?: string;
  /**  */
  category?: string;
  /**  */
  lastUpdateTime?: Date;
  /**  */
  version?: number;
  /**  */
  metaInfo?: string;
  /**  */
  deploymentId?: string;
  /**  */
  editorSourceValueId?: string;
  /**  */
  editorSourceExtraValueId?: string;
  suspensionState?: number;
  /** 预留其他字段 */
  [key: string]: any;
}