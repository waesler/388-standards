
/** @type { import('@storybook/vue3-vite').Preview } */
import '../src/assets/main.css'; // <-- this pulls in Tailwind

import { setup } from '@storybook/vue3-vite';
import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';
import ConfirmationService from 'primevue/confirmationservice';
import ToastService from 'primevue/toastservice';
import VueCookies from 'vue-cookies';

import { createI18n } from 'vue-i18n';

const preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "todo"
    }
  },
  tags: ['autodocs'],
};

setup(async (app) => {
  // Load your locale files like in main.js
  const [en, de] = await Promise.all([
    import('../src/locales/en-GB.json'),
    import('../src/locales/de-DE.json'),
  ]);

  const i18n = createI18n({
    legacy: false,
    locale: 'de-DE',
    fallbackLocale: 'de-DE',
    messages: {
      'en-GB': en.default,
      'de-DE': de.default,
    },
  });

  app.use(i18n);
  app.use(PrimeVue, { unstyled: true })
  app.use(ConfirmationService);
  app.use(ToastService);
  app.use(VueCookies, { expires: '1d' });
});

export default preview;
