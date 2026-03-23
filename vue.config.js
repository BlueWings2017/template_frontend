const { defineConfig } = require('@vue/cli-service');
const webpack = require('webpack');
require('dotenv').config();

module.exports = defineConfig({
  transpileDependencies: true,

  devServer: {
    client: { overlay: false },
    port: 3000,
    proxy: {
      '/api': {
        target: process.env.VUE_APP_BASE_URL,
        changeOrigin: true,
      },
      '/frame/fileRoot': {
        target: process.env.VUE_APP_BASE_URL,
        changeOrigin: true,
      },
    },
  },
  pluginOptions: {
    vuetify: {},
    i18n: {
      locale: process.env.VUE_APP_I18N_LOCALE,
      fallbackLocale: process.env.VUE_APP_I18N_FALLBACK_LOCALE,
      localeDir: 'locales',
      enableLegacy: true,
      runtimeOnly: false,
      compositionOnly: true,
      fullInstall: true,
    },
  },
  configureWebpack: {
    plugins: [
      new webpack.DefinePlugin({
        // Vue CLI is in maintenance mode, and probably won't merge my PR to fix this in their tooling
        // https://github.com/vuejs/vue-cli/pull/7443
        __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false',
      }),
    ],
  },
});
