import { watch } from "vue"
import { createI18n } from "vue-i18n"

import { currentLanguage } from "../composables/useLanguage"

import { SYS_LANGUAGE } from "../constants/sysLanguages"

import type { SysLanguage } from "../types/sysLanguages"

import ptBR from "./pt-BR"
import enUS from "./en-US"

export const i18n = createI18n({
    legacy: false,
    globalInjection: true,
    locale: currentLanguage.value,
    fallbackLocale: SYS_LANGUAGE.EN_US,
    messages: {
        [SYS_LANGUAGE.PT_BR]: ptBR,
        [SYS_LANGUAGE.EN_US]: enUS
    }
})

// Watch language update
watch(currentLanguage, (newLanguage: SysLanguage): void => {
    i18n.global.locale.value = newLanguage
})
