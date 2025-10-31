import * as CryptoJS from "crypto-js";
import { validatenull } from "@/utils/validate";
import website from "@/config/website";
/**
 *加密处理
 */
export const encryption = params => {
  const { data, type, param } = params;
  let { key } = params;
  const result = JSON.parse(JSON.stringify(data));
  if (type === "Base64") {
    param.forEach(ele => {
      result[ele] = btoa(result[ele]);
    });
  } else {
    param.forEach(ele => {
      const data = result[ele];
      key = CryptoJS.enc.Latin1.parse(key);
      const iv = key;
      // 加密
      const encrypted = CryptoJS.AES.encrypt(data, key, {
        iv: iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.ZeroPadding
      });
      result[ele] = encrypted.toString();
    });
  }
  return result;
};
/**
 * 过滤空值
 * @param form
 */
export const filterForm = form => {
  const obj = {};
  Object.keys(form).forEach(ele => {
    if (!validatenull(form[ele])) {
      obj[ele] = form[ele];
    }
  });
  return obj;
};

/**
 * list对象去重（根据对象的ID去重）
 * @param arr
 * @returns {*}
 */
export const unique = arr => {
  const res = new Map();
  return arr.filter(arr => !res.has(arr.id) && res.set(arr.id, 1));
};

/**
 * @param {Array} arr
 * @returns {Array}
 */
export function uniqueArr(arr) {
  return Array.from(new Set(arr));
}

/**
 * @param {Array} arr1
 * @param {Array} arr2
 * @returns {Array}
 */
export function diffArray(arr1, arr2) {
  arr1 = uniqueArr(arr1);
  arr2 = uniqueArr(arr2);
  return arr1
    .concat(arr2)
    .filter(arg => !(arr1.includes(arg) && arr2.includes(arg)));
}

/**
 * 判断当前页面是否是平台系统页面
 * 平台页面接口不需要 tenantId
 */
export const judgePlatformPage = () => {
  if (
    window.location.hash.indexOf("#/login") == -1 &&
    window.location.hash.indexOf("#/platform/") == -1 &&
    window.location.hash.indexOf("#/info/index") == -1 &&
    window.location.hash.indexOf("#/authredirect") == -1
  ) {
    return false;
  } else {
    return true;
  }
};
/**
 * 哪些页面的接口不需要传 token
 * @returns {boolean} true:是不需要 ，false:需要
 */
export const notAuthPage = () => {
  const notAuthPage = website.notAuthPage;
  const path = window.location.hash;
  let result = false;
  for (let i = 0; i < notAuthPage.length; i++) {
    if (path.indexOf(notAuthPage[i]) != -1) {
      result = true;
    }
  }
  return result;
};
