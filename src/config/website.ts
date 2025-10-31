/*
 * @Author: vic
 * @Date: 2025-09-04 11:32:59
 * @LastEditors: vic
 * @LastEditTime: 2025-10-17 11:00:21
 * @Description:
 */
export default {
  whiteList: [
    //配置无权限可以访问的页面和接口
    "/login",
    // "/404",
    // "/401",
    "/lock",
    "/refreshToken",
    "/authredirect",
    "/mall/shop/shopapply/form",
    "/upms/tenantapply/form",
    "/low/table/view",
    "/upms/tenant/index-outside"
  ],
  notAuthPage: [
    // 哪些页面的接口不需要 token
    "/mall/shop/shopapply/form",
    "/upms/tenantapply/form",
    "/workflow/review"
  ],
  initToken: "YWRtaW46YWRtaW4=", //白名单的地址也需要配置默认的授权token [base64加密 admin:admin]
  whiteTagList: ["/login", "/404", "/401", "/lock"],
  timeout: 30000, // 请求超时时间 默认30秒
  statusWhiteList: [428], //http的status默认放行不才用统一处理的,
  limitUploadImageSize: 2, // 配置统一素材限制上传图片大小 默认 2 M
  limitUploadFileSize: 100, // 配置统一限制上传文件(除了图片外)大小 默认 100 M
  //动态配置菜单的key(此处为兼容pureadmin脚手架 https://yiming_chang.gitee.io/pure-admin-doc/pages/routerMenu/)
  menu: {
    iconDefault: "icon-caidan",
    label: "label", // 名称
    path: "path",
    icon: "icon",
    children: "children",
    query: "query",
    sort: "sort",
    permission: "permission",
    href: "path",
    meta: "meta"
  }
};
