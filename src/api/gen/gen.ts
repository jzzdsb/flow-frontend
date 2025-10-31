/**
 * Copyright (C) 2024
 * All rights reserved, Designed By GcbdNovaX
 * 注意：
 * 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
 * 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
 * 一经发现盗用、分享等行为，将追究法律责任，后果自负
 */
import { http } from "@/utils/http";

function getPage(query) {
  return http.request<any>("get", "/gen/generator/page", { params: query });
}

function fetchDsList(query) {
  return http.request<any>("get", "/gen/dsconf/page", { params: query });
}

function fetchSelectDsList() {
  return http.request<any>("get", "/gen/dsconf/list");
}

function addObj(obj) {
  return http.request<any>("post", "/gen/dsconf/", { data: obj });
}

function getObj(id) {
  return http.request<any>("get", "/gen/dsconf/" + id);
}

function delObj(id) {
  return http.request<any>("delete", "/gen/dsconf/" + id);
}

function putObj(obj) {
  return http.request<any>("put", "/gen/dsconf/", { data: obj });
}

function generatorView(table) {
  return http.request<any>("post", "/gen/generator/view", { data: table });
}

function generatorCode(table) {
  return http
    .request<any>("post", "/gen/generator/code", {
      data: table,
      responseType: "arraybuffer"
    })
    .then(response => {
      const blob = new Blob([response.data], { type: "application/zip" });
      response = table.tableName + ".zip";
      const link = document.createElement("a");
      (link.href = URL.createObjectURL(blob)),
        (link.download = response),
        document.body.appendChild(link),
        link.click(),
        window.setTimeout(function () {
          URL.revokeObjectURL(blob as any), document.body.removeChild(link);
        }, 0);
    });
}

function reset(tableId) {
  return http.request<any>("post", "/gen/generator/reset/" + tableId);
}

export {
  getPage,
  fetchDsList,
  fetchSelectDsList,
  addObj,
  getObj,
  delObj,
  putObj,
  generatorView,
  generatorCode,
  reset
};
