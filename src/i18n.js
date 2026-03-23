import { createI18n } from 'vue-i18n';
import store from './store';

export async function loadLocaleMessages() {
  try {
    await store.dispatch('common/selectLocaleList');
    return store.getters['common/locales'];
  } catch (error) {
    console.error(error);
    return {};
  }
}

export function createI18nInstance(messages) {
  return createI18n({
    legacy: false,
    locale: store.state.common.locale || 'en',
    fallbackLocale: store.state.common.locale || 'en',
    messages,
  });
}

let i18n;

export async function initializeI18n() {
  const messages = await loadLocaleMessages();
  i18n = createI18nInstance(messages);
  return i18n;
}

export { i18n };
