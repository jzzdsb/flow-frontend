/**
 * 基础常量配置维持plus写法
 */
// 配置编译环境和线上环境之间的切换
const env = process.env;
// 腾讯地图KEY
const qqMapKey = "PFFBZ-RBM3V-IEEPP-UH6KE-6QUQE-C4BVJ";
//前端密码密钥，必须16位，和nacos配置文件base-gateway-dev.yml中的security.encode.key对应
const securityKey = "1234567891234567";
//后台第三方微信登录appId，微信开放平台申请网站应用：https://open.weixin.qq.com/
const wxAppId = "wxca90d5fea89f7bff";
//后台第三方QQ登录ClientId，QQ互联申请应用: https://connect.qq.com/
const qqClientId = "101888362";
//默认移动端（joolun-pro-mobile）商城H5域名，实际取域名管理中的默认域名, 用于：1、公众号自定义菜单中商城H5域名；2、店铺二维码地址,3.首页
const h5HostMobile = "http://xxx.com";
//默认PC端（joolun-pro-pc）商城H5域名，实际取域名管理中的默认域名, 用于：1、店铺首页PC端访问地址,2.首页
const h5HostPC = "https://xxx.com";
// 仅用于开发时 - 第三方登陆的回掉
const adminUrl = "https://xxx.com";
//小程序直播插件配置
const maLivePluginVersion = "1.2.10";
const maLivePluginProvider = "wx2b03c6e691cd7370";
//小程序用户隐私保护指引
const wxMauserPrivacy = {
  owner_setting: {
    contact_email: "1023530620@qq.com",
    notice_method: "按钮点击"
  },
  setting_list: [
    {
      privacy_text: "统计用户区域分布",
      privacy_key: "Location"
    },
    {
      privacy_text: "展示用户信息",
      privacy_key: "UserInfo"
    },
    {
      privacy_text: "登录系统",
      privacy_key: "PhoneNumber"
    }
  ]
};

export {
  qqMapKey,
  env,
  securityKey,
  wxAppId,
  qqClientId,
  adminUrl,
  maLivePluginVersion,
  maLivePluginProvider,
  wxMauserPrivacy
};

// 获取h5默认域名 - 默认域名在 系统管理 - 域名管理 中配置
import { getPage as getPageDomain } from "@/api/upms/h5portaldomain";
/**
 *  获取h5默认域名
 * @param isMp 是否为公众号,如果是公众号的域名只能使用默认值
 * @returns Promise<string> h5默认域名地址
 */
export async function getDomainH5(isMp: boolean = false) {
  if (isMp) {
    return h5HostMobile;
  }
  const response = await getPageDomain({
    current: 1,
    size: 1,
    isDefault: "1",
    type: "2" //1:PC端 2:移动端
  });
  if (response.data && response.data.records.length > 0) {
    return "http://" + response.data.records[0].id;
  }
  return h5HostMobile;
}
/**
 *  获取pc默认域名
 * @returns Promise<string> pc默认域名地址
 */
export async function getDomainH5PC() {
  const response = await getPageDomain({
    current: 1,
    size: 1,
    isDefault: "1",
    type: "1" //1:PC端 2:移动端
  });
  if (response.data && response.data.records.length > 0) {
    return "http://" + response.data.records[0].id;
  }
  return h5HostPC;
}
