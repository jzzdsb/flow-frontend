/**
 * Copyright (C) 2024
 * All rights reserved, Designed By GcbdNovaX
 * 注意：
 * 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
 * 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
 * 一经发现盗用、分享等行为，将追究法律责任，后果自负
 */
import { http } from "@/utils/http";

type Result = {
  ok: boolean;
  data: Array<any>;
};

type childrenMenu = {
  id: string;
  parentId: string;
  sort: number;
  children?: childrenMenu[];
  icon: string;
  name: string;
  spread: boolean;
  path: string;
  component: string;
  authority?: any;
  redirect?: any;
  keepAlive: string;
  code?: any;
  type: string;
  label: string;
  permission: string;
  createTime: string;
  updateTime: string;
};

type menu = {
  id: string;
  parentId: string;
  sort: number;
  children: childrenMenu[];
  icon: string;
  name: string;
  spread: boolean;
  path: string;
  component: string;
  authority?: any;
  redirect?: any;
  keepAlive: string;
  code?: any;
  type: string;
  label: string;
  permission: string;
  createTime: string;
  updateTime: string;
};

export const getAsyncRoutes = () => {
  return http.request<any>(
    "get",
    "/upms/menu?routerUrl=" + encodeURIComponent(location.hash)
  );
};
