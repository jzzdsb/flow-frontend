import { encryptAES } from '@/components/gcbd-design/src/utils/aes'
import { http } from "@/utils/http";


//获取表单设计列表
export const getFormList = (params) => {
  return http.request<any>("post", `/bpm/desform/page`, {params} )
}

//获取模板表单列表
export const getTemplateFormList = () => {
  return http.request<any>("get", `/bpm/desform/get/template` )
}

//新增表单设计
export const saveFormData = (data) => {
  // data = encryptAES(JSON.stringify(data))
  return http.request<any>("post", '/bpm/desform/save', {data} )
}

//修改表单设计
export const updateFormData = (data) => {
  // data = encryptAES(JSON.stringify(data))
  return http.request<any>("put", '/bpm/desform/update', {data} )
}

//获取表单设计详情数据
export const getFormDetail = (params) => {
  return http.request<any>("get", `/bpm/desform/detail`, {params} )
}

//外部链接访问获取详情数据
export const getOpenFormDetail = (params) => {
  return http.request<any>("get", `/bpm/open/desform/get/detail`, {params} )
}


//删除表单设计数据
export const deleteFormData = (ids) => {
  return http.request<any>("delete", `/bpm/desform/delete`, {data: ids} )
}

//解除表单设计锁定
export const unlockForm = (id) => {
  return http.request<any>("post", `/bpm/desform/unlock/${id}` )
}


//获取表单设计分组数据
export const getGroupData = (params) => {
  return http.request<any>("get", `/bpm/group/desform/list`, {params} )
}
//新增表单设计分组
export const saveGroupData = (data) => {
  return http.request<any>("post", `/bpm/group/desform/save`, {data} )
}
//修改表单设计分组
export const updateGroupData = (data) => {
  return http.request<any>("put", `/bpm/group/desform/update`, {data} )
}
//删除表单设计分组
export const deleteGroupData = (ids) => {
  return http.request<any>("delete", `/bpm/group/desform/delete`, {data: ids} )
}