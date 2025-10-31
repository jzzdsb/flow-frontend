import { useNav } from "./useNav";
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import { watch, onBeforeMount, type Ref } from "vue";

export function useTranslationLang(ref?: Ref) {
  const { $storage, changeTitle, handleResize } = useNav();
  const { locale, t } = useI18n();
  const route = useRoute();

  function translationCh() {
    $storage.locale = { locale: "zh-CN" };
    locale.value = "zh-CN";
    ref && handleResize(ref.value);
    // 刷新页面保证table组件的国际化
    window.location.reload();
  }

  function translationEn() {
    $storage.locale = { locale: "en" };
    locale.value = "en";
    ref && handleResize(ref.value);
    // 刷新页面保证table组件的国际化
    window.location.reload();
  }

  watch(
    () => locale.value,
    () => {
      changeTitle(route.meta);
    }
  );

  onBeforeMount(() => {
    locale.value = $storage.locale?.locale ?? "zh-CN";
  });

  return {
    t,
    route,
    locale,
    translationCh,
    translationEn
  };
}
