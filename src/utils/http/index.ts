import Axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type CustomParamsSerializer
} from "axios";
import type {
  PureHttpError,
  RequestMethods,
  PureHttpResponse,
  PureHttpRequestConfig
} from "./types.d";
import { stringify } from "qs";
import { message } from "@/utils/message";
import NProgress from "../progress";
import { formatToken, getSwitchTenantId, getToken } from "@/utils/auth";
import { useUserStoreHook } from "@/store/modules/user";
import website from "@/config/website";
import errorCode from "@/const/errorCode";
import { judgePlatformPage, notAuthPage } from "@/utils/gcbd-util";
import { useI18n } from "@/locales/setupI18n";
// 相关配置请参考：www.axios-js.com/zh-cn/docs/#axios-request-config-1
const defaultConfig: AxiosRequestConfig = {
  // 请求超时时间
  baseURL: import.meta.env.VITE_PUBLIC_API_PATH,
  timeout: website.timeout,
  headers: {
    Accept: "application/json, text/plain, */*",
    "Content-Type": "application/json",
    "X-Requested-With": "XMLHttpRequest"
  },
  // 数组格式参数序列化（https://github.com/axios/axios/issues/5142）
  paramsSerializer: {
    serialize: stringify as unknown as CustomParamsSerializer
  }
};

class PureHttp {
  constructor() {
    this.httpInterceptorsRequest();
    this.httpInterceptorsResponse();
  }

  /** `token`过期后，暂存待执行的请求 */
  private static requests = [];

  /** 防止重复刷新`token` */
  private static isRefreshing = false;

  /** 初始化配置对象 */
  private static initConfig: PureHttpRequestConfig = {};

  /** 保存当前`Axios`实例对象 */
  private static axiosInstance: AxiosInstance = Axios.create(defaultConfig);

  /** 重连原始请求 */
  private static retryOriginalRequest(config: PureHttpRequestConfig) {
    return new Promise(resolve => {
      PureHttp.requests.push((token: string) => {
        config.headers["Authorization"] = formatToken(token);
        resolve(config);
      });
    });
  }

  /** 请求拦截 */
  private httpInterceptorsRequest(): void {
    PureHttp.axiosInstance.interceptors.request.use(
      async (config: PureHttpRequestConfig): Promise<any> => {
        // 开启进度条动画
        NProgress.start();
        const switchTenantId = getSwitchTenantId();

        // 判断是否需要携带tenant-id
        if (
          config.isPlatform !== true &&
          switchTenantId &&
          !judgePlatformPage() &&
          config.url != "/upms/menu/tree"
        ) {
          if (config.url.indexOf("/upms/phone" +
            "/code") > -1) {
            // 验证码发送的接口，改为tenant-id
            config.headers["tenant-id"] = switchTenantId;
          } else {
            // 只有非平台系统页面传切换租户ID， 注意文件上传的headers不从这里判断，请参考素材库单独判断
            config.headers["switch-tenant-id"] = switchTenantId; // 切换租户ID
          }
        }
        // 优先判断post/get等方法是否传入回掉，否则执行初始化设置等回掉
        if (typeof config.beforeRequestCallback === "function") {
          config.beforeRequestCallback(config);
          // return config;
        }

        if (PureHttp.initConfig.beforeRequestCallback) {
          PureHttp.initConfig.beforeRequestCallback(config);
          return config;
        }
        /** 请求白名单，放置一些不需要token的接口（通过设置请求白名单，防止token过期后再请求造成的死循环问题） */
        const whiteList = website.whiteList;
        /** 请求白名单，放置一些不需要token的接口的页面 */
        return whiteList.some(v => config.url == v) || notAuthPage()
          ? config
          : new Promise(resolve => {
              const data = getToken();
              //判断headers是否有useToken,false表示自带 Authorization
              const useToken = (config.headers || {}).useToken === false;
              if (data && !useToken) {
                const now = new Date().getTime();
                const expired = parseInt(data.expires_in) - now <= 0;
                if (expired) {
                  //已过期
                  if (!PureHttp.isRefreshing) {
                    PureHttp.isRefreshing = true;
                    // token过期刷新
                    useUserStoreHook()
                      .handRefreshToken(data.refresh_token)
                      .then(res => {
                        const token = res.access_token;
                        config.headers["Authorization"] = formatToken(token);
                        PureHttp.requests.forEach(cb => cb(token));
                        PureHttp.requests = [];
                      })
                      .catch(e => {
                        // 刷新报错就直接退出登录
                        setTimeout(() => {
                          useUserStoreHook().logOut();
                        }, 10);
                      })
                      .finally(() => {
                        PureHttp.isRefreshing = false;
                      });
                  }

                  resolve(config);
                  // resolve(PureHttp.retryOriginalRequest(config));
                } else {
                  config.headers["Authorization"] = formatToken(
                    data.access_token
                  );
                  resolve(config);
                }
              } else {
                resolve(config);
              }
            });
      },
      error => {
        return Promise.reject(error);
      }
    );
  }

  /** 响应拦截 */
  private httpInterceptorsResponse(): void {
    const instance = PureHttp.axiosInstance;
    instance.interceptors.response.use(
      (response: PureHttpResponse) => {
        const { $t } = useI18n();
        // 请求成功拦截
        const $config = response.config;
        // 关闭进度条动画
        NProgress.done();
        const status = Number(response.status) || 200;
        const msg =
          response.data.msg ||
          $t(errorCode[status]) ||
          $t(errorCode["default"]);

        if (status !== 200 || response.data.code === 1) {
          message(msg, {
            type: "error",
            duration: 5000
          });
          return Promise.reject(msg);
        }
        // 优先判断post/get等方法是否传入回调，否则执行初始化设置等回调
        if (typeof $config.beforeResponseCallback === "function") {
          $config.beforeResponseCallback(response);
          if (Object.prototype.hasOwnProperty.call(response.data, "data")) {
            return response.data;
          } else return response; //兼容非统一返回格式
        }
        if (PureHttp.initConfig.beforeResponseCallback) {
          PureHttp.initConfig.beforeResponseCallback(response);
          if (Object.prototype.hasOwnProperty.call(response.data, "data")) {
            return response.data;
          } else return response; //兼容非统一返回格式
        }
        if (Object.prototype.hasOwnProperty.call(response.data, "data")) {
          return response.data;
        } else return response; //兼容非统一返回格式
      },
      (error: PureHttpError) => {
        const { $t } = useI18n();
        const $error = error;

        // 所有的响应异常 区分来源为取消请求/非取消请求-根据需要自行处理
        // $error.isCancelRequest = true;
        $error.isCancelRequest = Axios.isCancel($error);
        // 关闭进度条动画
        NProgress.done();
        // 超时 或 跨域 或 网络错误
        if ($error.code === "ECONNABORTED" || $error.code === "ERR_NETWORK") {
          message($error.message, {
            type: "error",
            duration: 5000
          });
          return Promise.reject($error);
        }
        const response = error.response;
        const status = Number(error.status) || response?.status || 200;
        let msg = $t(errorCode[status]) || $t(errorCode["default"]);
        let data = undefined;
        if (response) {
          data = response.data;
          msg = data.msg ? data.msg : msg;
        }
        if (status === 503 || status === 502) {
          message(`${msg ? msg : ""}`, {
            type: "error",
            duration: 5000
          });
          return Promise.reject($error);
        }
        // 登录过期
        if (status === 424 || data?.data === "invalid_token") {
          message(`${status}${msg ? msg : ""}`, {
            type: "error",
            duration: 5000
          });
          setTimeout(() => {
            useUserStoreHook().logOut();
          }, 10);
          return Promise.reject(new Error(msg));
        }
        if (msg && (status !== 200 || data?.code === 1)) {
          message(msg, {
            type: "error"
          });
          if (status === 500) {
            return Promise.resolve(response);
          } else {
            return Promise.reject(response);
          }
        }
        if (Object.prototype.hasOwnProperty.call(response.data, "data")) {
          return Promise.reject(response.data);
        }
        return Promise.reject($error);
      }
    );
  }

  /** 通用请求工具函数 */
  public request<T>(
    method: RequestMethods,
    url: string,
    param?: AxiosRequestConfig,
    axiosConfig?: PureHttpRequestConfig
  ): Promise<T> {
    const config = {
      method,
      url,
      ...param,
      ...axiosConfig
    } as PureHttpRequestConfig;

    // 单独处理自定义请求/响应回调
    return new Promise((resolve, reject) => {
      PureHttp.axiosInstance
        .request(config)
        .then((response: any) => {
          if (response.status && response.status != 200) {
            // 兼容特殊格式响应的接口返回
            reject(response);
          } else {
            resolve(response);
          }
        })
        .catch(error => {
          reject(error);
        });
    });
  }

  /** 单独抽离的`post`工具函数 */
  public post<T, P>(
    url: string,
    params?: AxiosRequestConfig<P>,
    config?: PureHttpRequestConfig
  ): Promise<T> {
    return this.request<T>("post", url, params, config);
  }

  /** 单独抽离的`get`工具函数 */
  public get<T, P>(
    url: string,
    params?: AxiosRequestConfig<P>,
    config?: PureHttpRequestConfig
  ): Promise<T> {
    return this.request<T>("get", url, params, config);
  }
  /** 原axios对象,用于AVUE获取字典数据 */
  public getAxios() {
    return PureHttp.axiosInstance;
  }
}

export const http = new PureHttp();

export const axios = http.getAxios();
