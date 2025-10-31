/**
 * Copyright (C) 2024
 * All rights reserved, Designed By GcbdNovaX
 * 注意：
 * 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
 * 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
 * 一经发现盗用、分享等行为，将追究法律责任，后果自负
 */
/**
 * 商城 客户端类型
 */
import { useI18n } from "@/locales/setupI18n";
const { $t } = useI18n();

/**
 * 客户端类型声明
 */

export type clientType = "MA" | "H5-WX" | "H5" | "APP" | "H5-PC";
/**
 * 客户端类型和值
 */
export const clientTypesValue = {
  MA: "MA",
  H5WX: "H5-WX",
  H5: "H5",
  APP: "APP",
  H5PC: "H5-PC",
  SHOPMOBILE: "-1" //店铺移动端
};
/**
 * 客户端类型和描述
 */
export const clientTypes = {
  MA: $t("commons.miniProgram"),
  "H5-WX": $t("commons.mpH5"),
  H5: "H5",
  APP: "APP",
  "H5-PC": $t("commons.pc")
};
/**
 * 订单类型和描述
 */
export const clientTypesOrder = {
  MA: $t("commons.miniProgram"),
  "H5-WX": $t("commons.mpH5"),
  H5: $t("commons.h5"),
  APP: $t("commons.app"),
  "H5-PC": $t("commons.pc"),
  UI: $t("commons.cashier")
};
