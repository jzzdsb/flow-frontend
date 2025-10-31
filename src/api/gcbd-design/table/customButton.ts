import { http } from "@/utils/http";


//获取自定义按钮列表
export const getBtnList = (params) => {
  return http.request<any>("get",`/bpm/enhance/button/${params.pageSize ? 'page' : 'list'}`, {params} )
}

//新增自定义按钮
export const saveBtnData = (data) => {
  return http.request<any>("post",'/bpm/enhance/button/save', {data} )
}

//修改自定义按钮
export const updateBtnData = (data) => {
  return http.request<any>( "put", '/bpm/enhance/button/update', {data} )
}

//获取自定义按钮详情数据
export const getBtnDetail = (id) => {
  return http.request<any>("get", `/bpm/enhance/button/detail?id=${id}` )
}

//删除自定义按钮数据
export const deleteBtnData = (ids) => {
  return http.request<any>("delete", `/bpm/enhance/button/delete`, {data: ids} )
}
