import type { App } from "vue";
import type { I18n, I18nOptions } from "vue-i18n";
import { createI18n } from "vue-i18n";
import { storageLocal } from "@pureadmin/utils";

import { responsiveStorageNameSpace } from "@/config";
export let i18n: ReturnType<typeof createI18n>;
// i18n lang data 当前的语言包
export let localesLangData = {};

// export async function setLocaleMessage(locale = 'zh-CN'){
//   const defaultLocal = await import(`./lang/${locale}.ts`);
//   const message = defaultLocal.default?.message ?? {};
//   i18n.global.setLocaleMessage(locale, message)
// }

async function createI18nOptions(): Promise<I18nOptions> {
  let locale =
    storageLocal().getItem<StorageConfigs>(
      `${responsiveStorageNameSpace()}locale`
    )?.locale ?? "zh-CN";
  if (locale == "zh") {
    locale = "zh-CN";
  }
  const defaultLocal = await import(`./lang/${locale}.ts`);
  const message = defaultLocal.default?.message ?? {};
  localesLangData = message;
  return {
    legacy: false,
    locale: locale,
    fallbackLocale: "en",
    messages: {
      [locale]: message
    },
    silentTranslationWarn: false, // true - warning off 控制台警告
    missingWarn: true,
    silentFallbackWarn: false,
    // 添加缺失翻译处理函数
    missing: (locale: string, key: string) => {
      // 返回键值的最后一部分作为默认显示
      const parts = key.split('.');
      return parts[parts.length - 1] || key;
    }
    // fallbackWarn: false
  };
}

// setup i18n instance with glob
export async function setupI18n(app: App) {
  const options = await createI18nOptions();
  i18n = createI18n(options) as I18n;
  app.use(i18n);
}

/** 此函数只是配合i18n Ally插件来进行国际化智能提示，并无实际意义（只对提示起作用），如果不需要国际化可删除 */
/** 请在其他ts文件地方使用useI18n */
export const $t = (key: string) => key;
/*
  1. 通过useI18n获取i18n实例
  2. 通过$t获取翻译函数
 */
export function useI18n(namespace?: string): {
  $t: I18nGlobalTranslation;
} {
  const normalFn = {
    $t: (key: string) => {
      return getKey(namespace, key);
    }
  };

  if (!i18n) {
    return normalFn;
  }

  const { t, ...methods } = i18n.global;

  const tFn: I18nGlobalTranslation = (key: string, ...arg: any[]) => {
    if (!key) return "";
    if (!key.includes(".") && !namespace) return key;

    return (
      t as (arg0: string, ...arg: I18nTranslationRestParameters) => string
    )(getKey(namespace, key), ...(arg as I18nTranslationRestParameters));
  };
  return {
    ...methods,
    $t: tFn
  };
}
function getKey(namespace: string | undefined, key: string) {
  if (!namespace) {
    return key;
  }
  if (key.startsWith(namespace)) {
    return key;
  }
  return `${namespace}.${key}`;
}

type I18nGlobalTranslation = {
  (key: string): string;
  (key: string, locale: string): string;
  (key: string, locale: string, list: unknown[]): string;
  (key: string, locale: string, named: Record<string, unknown>): string;
  (key: string, list: unknown[]): string;
  (key: string, named: Record<string, unknown>): string;
};

type I18nTranslationRestParameters = [string, any];
