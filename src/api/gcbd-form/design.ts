import { http } from "@/utils/http";

export const getActionApi = (url, option) => {
  return http.request('get', url, { params: option })
}

export const postActionApi = (url, option) => {
  return http.request('post', url, { data: option })
}

export const putActionApi = (url, option) => {
  return http.request('put', url, { data: option })
}

export const deleteActionApi = (url, option) => {
  return http.request('delete', url, { params: option })
}

export const downloadActionApi = (url, option) => {
  return http.request('get', url, { params: option })
}

export const uploadActionApi = (url, option) => {
  return http.request('post', url, { data: option })
}


// 查询表数据
const getTableObj = (name: string) => {
  return http.request<RespVO>('post', `/bpm/dynamic/crud/${name}/list`)
}

export {getTableObj}