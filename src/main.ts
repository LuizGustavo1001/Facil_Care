import { createApp } from 'vue'
import {
    ScrollRestoration,
    SCROLL_RESTORATION_CAPTURE_DEFAULT,
    SCROLL_RESTORATION_RESTORE_DEFAULT
} from 'vue-router/experimental'


import App from './App.vue'

import router from './router/vueRoute'
import { i18n } from "./locales/i18n"

import './assets/styles/tokens.css'
import './assets/styles/typography.css'
import './assets/styles/global.css'
import './assets/styles/themes.css'
import './assets/styles/utilities.css'
import './assets/styles/colorScheme.css'

import { registerSW } from "virtual:pwa-register"

registerSW({ immediate: true })

const app = createApp(App)

app.use(ScrollRestoration, {
    router,
    capture: SCROLL_RESTORATION_CAPTURE_DEFAULT,
    restore: SCROLL_RESTORATION_RESTORE_DEFAULT
})

app.use(i18n)
app.use(router)
app.mount('#app')