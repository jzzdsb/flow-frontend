import { http } from "@/utils/http";


export type DictTypeVO = {
  id: number | undefined
  name: string
  type: string
  status: number
  remark: string
  createTime: Date
}

export type DictDataVO = {
  id: number | undefined
  sort: number | undefined
  label: string
  value: string
  dictType: string
  status: number
  colorType: string
  cssClass: string
  remark: string
  createTime: Date
}


// 查询字典数据（精简)列表
export const getSimpleDictTypeList = () => {
  return http.request<any>('get', '/bpm/form/list-all-simple')
}

// 查询字典数据（精简)列表
export const getSimpleDictDataList = () => {
  return http.request<any>('get', '/bpm/form/simple-list')
}