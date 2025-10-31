import { http } from "@/utils/http";

function getPage(query: PageVO) {
  return http.request<PageRespVO>("get", "/base/spi/page", {
    params: query
  });
}

function addObj(obj: ObjVO) {
  return http.request<RespVO>("post", "/base/spi", {
    data: obj
  });
}

function getObj(id: string) {
  return http.request<ObjVO>("get", "/base/spi/" + id);
}

function delObj(id: string) {
  return http.request<RespVO>("delete", "/base/spi/" + id);
}

function putObj(obj: ObjVO) {
  return http.request<RespVO>("put", "/base/spi", {
    data: obj
  });
}

export { getPage, addObj, getObj, delObj, putObj };

/**
 * SPI实现注册表对象类型声明
 */
export interface ObjVO {
  // 主键ID
  id?: string;
  // 接口全限定名
  interfaceName?: string;
  // 实现标识名
  implName?: string;
  // 显示名称（中文）
  displayName?: string;
  // 实际实现类全限定名
  actualClass?: string;
  // 实现配置(JSON格式)
  implConfig?: string;
  // 优先级(0-100)
  priority?: number;
  // 作用域(singleton/prototype)
  scope?: string;
  // 版本号
  version?: string;
  // 分组名称
  groupName?: string;
  // 激活条件表达式
  conditions?: string;
  // 是否启用
  enabled?: string;
  // 名称
  remark?: string;
  // 创建人
  createId?: string;
  // 修改人
  updateId?: string;
  // 扩展值
  extValue?: string;

  /** 预留其他字段 */
  [key: string]: any;
}
