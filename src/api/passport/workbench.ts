import { http } from "@/utils/http";

function saveUserApp(query: PageVO) {
  return http.request("post", "/passport/appinfomanage/saveUserApp", {
    data: query
  });
}
function getWorkbench() {
  return http.request<any>("get", "/upms/dict/type/click_workbench");
}

function getContent() {
  return http.request<any>("get", "/upms/dict/type/app_Content");
}

export { saveUserApp, getWorkbench, getContent };
