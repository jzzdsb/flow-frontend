import type { RouteRecordName } from "vue-router";
import { ObjVO as SysUserType } from "@/api/upms/user";
export type cacheType = {
  mode: string;
  name?: RouteRecordName;
};

export type positionType = {
  startIndex?: number;
  length?: number;
};

export type appType = {
  sidebar: {
    opened: boolean;
    withoutAnimation: boolean;
    // 判断是否手动点击Collapse
    isClickCollapse: boolean;
  };
  layout: string;
  device: string;
  viewportSize: { width: number; height: number };
};

export type multiType = {
  path: string;
  name: string;
  meta: any;
  query?: object;
  params?: object;
};

export type setType = {
  title: string;
  fixedHeader: boolean;
  hiddenSideBar: boolean;
};

export type userType = {
  avatar?: string;
  username?: string;
  nickname?: string;
  roles?: Array<string>;
  isRemembered?: boolean;
  loginDay?: number;
};

// 重命名一下
export type userInfo = SysUserType;
export type userInfoType = {
  username?: string;
  roles?: Array<string>;
  sysUser?: SysUserType;
  userInfo?: userInfo;
  permissions?: Array<string>;
  switchTenantList?: Array<string>;
  tenantInfo?: any;
  currentPage?: number;
};

export type logsList = {
  type: any;
  url: string;
  message: any;
  stack: any;
  time: any;
};
