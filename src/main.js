import { createApp, inject } from 'vue'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'
import App from './App.vue'
import VueMatomo from 'vue-matomo'
import ConfirmationService from 'primevue/confirmationservice';
import ToastService from 'primevue/toastservice';
import VueCookies from "vue-cookies";
import './assets/main.css'

import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura';
import router from './router'

const loadLocaleMessages = async (locale) => {
  const messages = await import(`./locales/${locale}.json`)
  return messages.default
}

;(async () => {
  const en = await loadLocaleMessages('en-GB')
  const de = await loadLocaleMessages('de-DE')

  const i18n = createI18n({
    legacy: false,
    locale: 'de-DE',
    fallbackLocale: 'de-DE',
    messages: { en, de },
  })

  const $cookie = inject("$cookies");

  const app = createApp(App)
  app.use(createPinia())
  app.use(router)
  app.use(PrimeVue, { unstyled: true })
  app.use(i18n)
  app.use(VueCookies, { expires: "1d" });
  app.use(ConfirmationService)
  app.use(ToastService)
  app.use(PrimeVue, { ripple: true }) // enables ripple in PrimeVue config (optional but nice)
  // app.directive('ripple', Ripple) // uncomment if you import Ripple directive
  // app.use(VueMatomo, {
  //   host: '{YOUR_MATOMO_INSTANCE_URL}',
  //   siteId: {YOUR_SITE_ID},
  // })
  app.mount('#app')
})()
