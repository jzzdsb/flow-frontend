import { http } from "@/utils/http";



//获取Java增强列表
export const getJavaList = (params) => {
  return http.request<any>("get", `/bpm/enhance/java/${params.pageSize ? 'page' : 'list'}`, {params})
}

//新增Java增强
export const saveJavaData = (data) => {
  return http.request<any>("post", '/bpm/enhance/java/save', {data})
}

//修改Java增强
export const updateJavaData = (data) => {
  return http.request<any>("put", '/bpm/enhance/java/update', {data})
}

//获取Java增强详情数据
export const getJavaDetail = (id) => {
  return http.request<any>("get", `/bpm/enhance/java/detail?id=${id}`)
}

//删除Java增强数据
export const deleteJavaData = (ids) => {
  return http.request<any>("delete", '/bpm/enhance/java/delete', {data: ids})
}

