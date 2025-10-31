import { useI18n } from "@/locales/setupI18n";
const { $t } = useI18n();

const operates = [
  {
    title: "login.phoneLogin"
  }
  // ,
  // {
  //   title: "login.applyShop"
  // },
  // {
  //   title: "login.applyMall"
  // }
];

const thirdParty = [
  {
    name: "WX",
    title: "login.weChatLogin",
    icon: "wechat"
  },
  {
    name: "QQ",
    title: "login.qqLogin",
    icon: "qq"
  }
];

export { operates, thirdParty };
