<template>
  <!-- 国际化 -->
  <el-dropdown id="header-translation" trigger="click">
    <globalization
      class="navbar-bg-hover w-[40px] h-[48px] p-[11px] cursor-pointer outline-none"
    />
    <template #dropdown>
      <el-dropdown-menu class="translation">
        <el-dropdown-item
          :style="getDropdownItemStyle(locale, 'zh-CN')"
          :class="['dark:!text-white', getDropdownItemClass(locale, 'zh-CN')]"
          @click="translationCh"
        >
          <IconifyIconOffline
            v-show="locale === 'zh-CN'"
            class="check-zh"
            :icon="Check"
          />{{ $t("layout.simplifiedChinese") }}</el-dropdown-item
        >
        <el-dropdown-item
          :style="getDropdownItemStyle(locale, 'en')"
          :class="['dark:!text-white', getDropdownItemClass(locale, 'en')]"
          @click="translationEn"
        >
          <span v-show="locale === 'en'" class="check-en">
            <IconifyIconOffline :icon="Check" />
          </span>
          English
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>
<script setup lang="ts">
import globalization from "@/assets/svg/globalization.svg?component";
import Check from "@iconify-icons/ep/check";
import { useNav } from "@/layout/hooks/useNav";
import { useTranslationLang } from "@/layout/hooks/useTranslationLang";
const { locale, translationCh, translationEn } = useTranslationLang();
const { getDropdownItemStyle, getDropdownItemClass } = useNav();
</script>
