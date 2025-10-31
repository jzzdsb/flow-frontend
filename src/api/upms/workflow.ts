import { http } from "@/utils/http";

/**
 * 流程管理分页
 * @param query 查询参数
 * @returns
 */
export function getModelPage(query) {
  return http.request<PageRespVO>("get", "/upms/model/page", { params: query });
}
/**
 * 发布模型接口
 * @param data - 需要发布的模型数据
 * @returns 返回一个Promise，解析为RespVO类型的响应数据
 */
export function publishModel(data: any) {
  return http.request<RespVO>("post", "/upms/model/publish", { data });
}
/**
 * 激活或挂起模型接口
 * @param id 模型ID
 * @param enable 激活或挂起状态
 * @returns 返回一个Promise，解析为RespVO类型的响应数据
 */
export function deployModel(id: string, enable: number) {
  return http.request<RespVO>(
    "post",
    `/upms/model/status/${id}?enable=${enable}`
  );
}
/**
 * 删除模型接口
 * @param id 模型ID
 * @returns 返回删除操作的响应结果
 */
export function deleteModel(id: string) {
  return http.request<RespVO>("delete", `/upms/model/${id}`);
}
/**
 * 根据模型ID获取模型信息
 * @param id 模型ID
 * @returns 返回模型信息的响应对象
 */
export function getModelById(id: string) {
  return http.request<RespVO>("get", `upms/model/definition/${id}`);
}
/**
 * 获取用户列表树形结构数据
 * @param ids 可选参数，用于指定需要获取的用户ID列表，不传则获取全部用户
 * @returns 返回一个Promise，解析为RespVO类型的响应数据
 */
export function getUserList(ids?: any) {
  return http.request<RespVO>("get", "/upms/user/tree", { params: { ids } });
}
/**
 * 根据用户id获取用户名称
 * @param id 用户id
 * @returns 用户信息
 */
export function getByUsername(id) {
  return http.request<RespVO>("get", "/upms/user/" + id);
}

/**
 * 获取角色列表
 * @param query - 查询参数对象
 * @returns 返回一个Promise，解析为角色列表的响应数据
 */
export function getRoleList(query) {
  return http.request<RespVO>("get", "/upms/role/list", { params: query });
}
/**
 * 根据角色ID获取角色信息
 * @param id - 角色ID
 * @returns 返回一个Promise，解析为RespVO类型的响应对象
 */
export function getRoleById(id) {
  return http.request<RespVO>("get", "/upms/role/" + id);
}
/**
 * 我发起的流程
 * @param params 参数
 * @returns
 */
export function getMyProcessList(params) {
  return http.request<PageRespVO>(
    "get",
    "/upms/process/instance/my-initiated",
    {
      params
    }
  );
}
/**
 * 我的待办
 * @param params 参数
 * @returns
 */
export function getTodoList(params) {
  return http.request<PageRespVO>(
    "get",
    "upms/process/instance/my-pending-approvals",
    {
      params
    }
  );
}
/**
 * 我的已办
 * @param params 参数
 * @returns
 */
export function getDoneList(params) {
  return http.request<PageRespVO>(
    "get",
    "/upms/process/instance/my-completed-approvals",
    {
      params
    }
  );
}
/**
 * 抄送给我的
 * @param params 参数
 * @returns
 */
export function getMyCCList(params) {
  return http.request<PageRespVO>(
    "get",
    "/upms/process/instance/my-cc-records",
    {
      params
    }
  );
}

/**
 * 查看流程详情
 * @param processInstanceId 流程实例id
 */
export function getProcessDetail(processInstanceId: string) {
  return http.request<RespVO>(
    "get",
    `/upms/process/instance/approval-details/${processInstanceId}`
  );
}
/**
 * 审批通过
 * @param data {taskId: string,comment: string}
 */
export function approve(data) {
  return http.request<RespVO>("post", "/upms/process/instance/approve", {
    data
  });
}
/**
 * 审批拒绝
 * @param data {taskId: string,comment: string}
 */
export function reject(data) {
  return http.request<RespVO>("post", "/upms/process/instance/reject", {
    data
  });
}

/**
 * 查询可退回列表
 */
export function getReturnList(processInstanceId: string) {
  return http.request<RespVO>(
    "get",
    `/upms/process/instance/rollback-nodes/${processInstanceId}`
  );
}

/**
 * 退回
 */
export function returnTask(data) {
  return http.request<RespVO>("post", "/upms/process/instance/rollback", {
    data
  });
}
export function carbonCopy(data: {
  processInstanceId: string;
  ccUserIds: string[];
  ccComment?: string;
}) {
  return http.request<RespVO>("post", "/upms/process/instance/cc-to-user", {
    data
  });
}
