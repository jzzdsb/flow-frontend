import { http } from "@/utils/http";


//获取SQL增强列表
export const getSqlList = (params) => {
  return http.request<any>("get", `/bpm/enhance/sql/${params.pageSize ? 'page' : 'list'}`, {params} )
}

//新增SQL增强
export const saveSqlData = (data) => {
  return http.request<any>("post", '/bpm/enhance/sql/save', {data} )
}

//修改SQL增强
export const updateSqlData = (data) => {
  return http.request<any>("put", '/bpm/enhance/sql/update', {data} )
}

//获取SQL增强详情数据
export const getSqlDetail = (id) => {
  return http.request<any>("get", `/bpm/enhance/sql/detail?id=${id}` )
}

//删除SQL增强数据
export const deleteSqlData = (ids) => {
  return http.request<any>("delete", '/bpm/enhance/sql/delete', {data: ids} )
}
