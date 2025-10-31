import { openWindow } from "@/utils/auth";
import { qqClientId, wxAppId, env, adminUrl } from "@/config/env";
// 第三方登录
export function thirdPartLogin(thirdPart: string) {
  let url: string;
  let redirect_uri = encodeURIComponent(
    window.location.origin + "/#/authredirect"
  );
  if (env === "development") {
    // 本地开发环境
    redirect_uri = encodeURIComponent(adminUrl + "/#/authredirect");
  }
  if (thirdPart === "WX") {
    url = `https://open.weixin.qq.com/connect/qrconnect?appid=${wxAppId}&redirect_uri=${redirect_uri}&state=WX_LOGIN&response_type=code&scope=snsapi_login#wechat_redirect`;
  } else if (thirdPart === "QQ") {
    url = `https://graph.qq.com/oauth2.0/authorize?response_type=code&state=QQ_LOGIN&client_id=${qqClientId}&redirect_uri=${redirect_uri}`;
  }
  openWindow(url, thirdPart, 540, 540);
}
