/**
 * Copyright (C) 2024
 * All rights reserved, Designed By GcbdNovaX
 * 注意：
 * 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
 * 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
 * 一经发现盗用、分享等行为，将追究法律责任，后果自负
 */
import { http } from "@/utils/http";
import website from "@/config/website";
import type { LoginInfo } from "@/utils/auth";
import type { resultType } from "@/utils/http/types";
const scope = "server";

/** 账号登录 */
export const loginByUsernameApi = data => {
  data.username = data.username.trim();

  const grant_type = "password";
  return http.request<resultType<LoginInfo>>(
    "post",
    "/auth/oauth2/token",
    { params: { ...data, grant_type, scope } },
    {
      headers: {
        Authorization: "Basic " + website.initToken,
        useToken: false
      }
    }
  );
};
// 根据手机号登录
export const loginByPhoneApi = (phone: string, code) => {
  const grant_type = "sms_login";
  let phoneStr = phone.toString();
  //打印phoneStr类型
  return http.request<resultType<LoginInfo>>("post", "/auth/oauth2/token", {
    headers: {
      Authorization: "Basic " + website.initToken,
      useToken: false
    },
    params: { phone: phoneStr, code: code, grant_type }
  });
};
// 根据第三方登录
export const loginByThirdPartyApi = (type, code, redirectUri) => {
  const grant_type = "third_party";
  return http.request<resultType<LoginInfo>>("post", "/auth/oauth2/token", {
    headers: {
      Authorization: "Basic " + website.initToken,
      useToken: false
    },
    params: { type: type, code: code, redirectUri: redirectUri, grant_type }
  });
};
export const refreshTokenApi = refresh_token => {
  const grant_type = "refresh_token";
  return http.request<resultType<LoginInfo>>(
    "post",
    "/auth/oauth2/token",
    { params: { refresh_token, grant_type, scope } },
    {
      headers: {
        useToken: false,
        Authorization: "Basic " + website.initToken
      }
    }
  );
};
export const getUserInfoApi = () => {
  return http.request<any>("get", "/upms/user/info");
};

export const logoutApi = () => {
  return http.request<any>("delete", "/auth/token/logout");
};
