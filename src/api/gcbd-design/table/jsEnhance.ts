import { encryptAES } from '@/components/gcbd-design/src/utils/aes'
import { http } from "@/utils/http";


//新增Js增强
export const saveJsData = (data) => {
  data = encryptAES(JSON.stringify(data))
  return http.request<any>("post", '/bpm/enhance/js/save', {data} )
}

//修改Js增强
export const updateJsData = (data) => {
  data = encryptAES(JSON.stringify(data))
  return http.request<any>("put", '/bpm/enhance/js/update', {data} )
}

//获取Js增强详情数据
export const getJsDetail = (params) => {
  return http.request<any>("get", '/bpm/enhance/js/detail', {params} )
}

//解除Js增强锁定
export const unlockJs = (dbformId, type) => {
  return http.request<any>("post", `/bpm/enhance/js/unlock/${dbformId}?type=${type}` )
}
