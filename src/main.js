import { createApp } from 'vue';
import App from './App.vue';
import store from './store';
import router from './router';
import vuetify from './plugins/vuetify';
import { loadFonts } from './plugins/webfontloader';
import { initializeI18n } from './i18n';
import '@/assets/scss/index.scss';

loadFonts();

async function initializeApp() {
  await store.dispatch('common/selectLocaleList');
  const i18n = await initializeI18n();

  const app = createApp(App);
  app.use(i18n).use(router).use(store).use(vuetify).mount('#app');
}

initializeApp();
