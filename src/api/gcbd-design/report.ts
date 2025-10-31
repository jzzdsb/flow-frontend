import { http } from "@/utils/http";


//获取报表列表
export const getDbList = (data) => {
  const url = `/bpm/report/page?pageNo=${data.pageNo}&pageSize=${data.pageSize}`
  delete data.pageNo
  delete data.pageSize
  return http.request<any>("post", url, {data})
}

//新增报表配置
export const saveDbData = (data) => {
  return http.request<any>("post", '/bpm/report/save', {data})
}

//修改报表配置
export const updateDbData = (data) => {
  return http.request<any>("put", '/bpm/report/update', {data})
}

//删除报表配置
export const deleteDbData = (ids) => {
  return http.request<any>("delete", '/bpm/report/delete', {data: ids})
}

//获取报表详情数据
export const getDbDetail = (id) => {
  return http.request<any>("post", `/bpm/report/detail?reportId=${id}`, {data: ['all']})
}


//获取报表分组数据
export const getGroupData = (params) => {
  return http.request<any>("get", `/bpm/group/report/list`, {params})
}
//新增报表分组
export const saveGroupData = (data) => {
  return http.request<any>("post", `/bpm/group/report/save`, {data})
}
//修改报表分组
export const updateGroupData = (data) => {
  return http.request<any>("put", `/bpm/group/report/update`, {data})
}
//删除报表分组
export const deleteGroupData = (ids) => {
  return http.request<any>("delete", `/bpm/group/report/delete`, {data: ids})
}


//校验报表编码是否存在
export const verifyReportCode = (code) => {
  return http.request<any>("get", '/bpm/report/check/report-code?reportCode=' + code)
}


//复制报表
export const copyReportData = (reportCode, newReportCode) => {
  return http.request<any>("get", `/bpm/report/copy/${reportCode}?reportCode=${newReportCode}`)
}

//获取报表Web配置数据
export const getWebConfig = (reportCode) => {
  return http.request<any>("get", '/bpm/report/get/web-config?reportCode=' + reportCode)
}

//导出报表数据
export const exportExcelData = (reportCode, data?) => {
  // return request.download({ url: `/bpm/excel/exportReport/${reportCode}`, method: 'POST', data })
  return http.request<any>("post", `/bpm/excel/exportReport/${reportCode}`, {data}, {responseType: 'blob'})
}

//获取报表数据
export const getTableList = (reportCode, data?, isOpen?) => {
  return http.request<any>("post", `/bpm/${isOpen ? 'open/report' : 'report-data'}/list/${reportCode}`, {data})
}


/**
 * 批量获取报表数据
 * reportCodes:报表编码 多个用逗号隔开 xxx,xxx
 * data:报表对应的搜索值
 * 格式 {
 *        报表编码:{搜索配置}
 *      }
 * */
export const batchGetTableList = (reportCodes: string, data?) => {
  return http.request<any>("post", `/bpm/report-data/batch/list/${reportCodes}`, {data})
}


