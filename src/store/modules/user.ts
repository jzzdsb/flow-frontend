import { defineStore } from "pinia";
import { store } from "@/store";
import { securityKey } from "@/config/env";
import { encryption } from "@/utils/gcbd-util";
import type { userInfoType, userInfo } from "../types";
import { routerArrays } from "@/layout/types";
import { router, resetRouter } from "@/router";
import { storageLocal } from "@pureadmin/utils";
import {
  ssoLoginApi,
  loginByUsernameApi,
  loginByPhoneApi,
  loginByThirdPartyApi,
  refreshTokenApi,
  getUserInfoApi,
  logoutApi
} from "@/api/login";
import { getMyTenant } from "@/api/upms/tenant";
import { useMultiTagsStoreHook } from "@/store/modules/multiTags";
import {
  setToken,
  removeToken,
  CACHE_KEY,
  type LoginInfo,
  setSwitchTenantId,
  getSwitchTenantId
} from "@/utils/auth";
import { setUserInfo } from "@/utils/auth";
import { getToken } from "@/utils/auth";
import type { resultType } from "@/utils/http/types";
import { getSwitchTenantList } from "@/api/upms/tenant";

export const useUserStore = defineStore({
  id: "pure-user",
  state: (): userInfoType => ({
    username:
      storageLocal().getItem<userInfoType>(CACHE_KEY.SESSION)?.username ?? "",
    roles: storageLocal().getItem<userInfoType>(CACHE_KEY.SESSION)?.roles ?? [],
    permissions: [],
    // 判断登录页面显示哪个组件（0：登录（默认）、1：手机登录、2：店铺入驻、3：商城入驻、4：忘记密码）
    currentPage: 0,
    userInfo: {
      id: "",
      username: "",
      type: "0", // type账号类型: -1、系统管理员: 1、租户管理员: 2、店铺管理员:3、供应商账号
      shopId: ""
    } as userInfoType,
    tenantInfo: {
      // 当前租户信息
      id: undefined,
      name: "",
      status: 0, // 0 未到期 1 已到期
      expireTime: undefined
    },
    switchTenantList: []
  }),
  actions: {
    /** 存储用户名 */
    SET_USERNAME(username: string) {
      this.username = username;
    },
    /** 存储用户信息 */
    SET_USERINFO(userInfo: userInfo) {
      this.userInfo = userInfo;
    },
    /** 存储角色 */
    SET_ROLES(roles: Array<string>) {
      this.roles = roles;
    },
    /** 存储登录页面显示哪个组件 */
    SET_CURRENTPAGE(value: number) {
      this.currentPage = value;
    },
    /** 登入 */
    loginByUsername(data) {
      return new Promise<LoginInfo>((resolve, reject) => {
        const loginForm = encryption({
          data: data,
          key: securityKey,
          param: ["password"]
        });
        loginByUsernameApi(loginForm)
          .then(response => {
            setToken(response.data);
            resolve(response.data);
          })
          .catch(error => {
            reject(error);
          });
      });
    },
    // 根据手机号登录
    loginByPhone(data) {
      return new Promise<LoginInfo>((resolve, reject) => {
        loginByPhoneApi(data.phone, data.code)
          .then(response => {
            setToken(response.data);
            resolve(response.data);
          })
          .catch(error => {
            reject(error);
          });
      });
    },
    // 第三方根据OpenId登录
    loginByThirdParty(param) {
      return new Promise<LoginInfo>((resolve, reject) => {
        loginByThirdPartyApi(param.type, param.code, param.redirectUri)
          .then(response => {
            setToken(response.data);
            resolve(response.data);
          })
          .catch(error => {
            reject(error);
          });
      });
    },
    async setUserInfoAction() {
      if (!getToken()) {
        this.logOut();
        return null;
      }
      try {
        const data: resultType<userInfoType> = await getUserInfoApi();
        const userInfo = data.data;
        setUserInfo(userInfo);
        if (userInfo && userInfo.sysUser.type == "-1") {
          await this.setDefaultTenant();
          await this.refreshTenantInfo();
        }
      } catch (error) {
        console.log(error);
      }
    },
    /** 存储租户信息 */
    setTenantInfo(tenantInfo: any) {
      this.tenantInfo = tenantInfo;
    },
    /** 获取租户信息 */
    async getTenantInfo() {
      if (this.tenantInfo.id) {
        return this.tenantInfo;
      } else {
        await this.refreshTenantInfo();
        return this.tenantInfo;
      }
    },
    /** 刷新租户信息 */
    async refreshTenantInfo() {
      const response = await getMyTenant({});
      this.tenantInfo = response.data;
    },
    async setDefaultTenant() {
      await this.getTenantList();
      const tenantId = getSwitchTenantId();
      if (!tenantId && this.switchTenantList.length > 0) {
        //没有切换租户或没有绑定该切换租户，则默认切换到第一个租户
        setSwitchTenantId(this.switchTenantList[0].id);
      }
    },
    getTenantList() {
      //获取租户列表
      return new Promise((resolve, reject) => {
        getSwitchTenantList()
          .then(res => {
            this.switchTenantList = res.data;
            resolve(res);
          })
          .catch(err => {
            reject(err);
          });
      });
    },
    /** 前端登出 */
    logOut() {
      logoutApi()
        .then(() => {})
        .catch(() => {})
        .finally(() => {
          this.username = "";
          this.roles = [];
          this.userInfo = {};
          removeToken();
          useMultiTagsStoreHook().handleTags("equal", [...routerArrays]);
          resetRouter();
          router.push("/login");
          // 保证数据切换成功，刷新一下页面
          setTimeout(() => {
            window.location.reload();
          }, 100);
        });
    },
    /** 刷新`token` */
    async handRefreshToken(data) {
      return new Promise<LoginInfo>((resolve, reject) => {
        refreshTokenApi(data)
          .then(res => {
            if (res) {
              setToken(res.data);
            }
            resolve(res.data);
          })
          .catch(error => {
            reject(error);
          });
      });
    }
  }
});

export function useUserStoreHook() {
  return useUserStore(store);
}
