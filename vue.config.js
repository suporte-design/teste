const webpack = require('webpack');

module.exports = {
  pluginOptions: {
    quasar: {
      importStrategy: 'kebab',
      rtlSupport: false
    },
    i18n: {
      enableLegacy: false,
      runtimeOnly: false,
      compositionOnly: false,
      fullInstall: true
    }
  },
  configureWebpack: {
    mode: "production",
    plugins: [
      new webpack.DefinePlugin({
        mode: "production",
        __INTLIFY_PROD_DEVTOOLS__: false,
        __VUE_I18N_FULL_INSTALL__: true,
        __VUE_I18N_LEGACY_API__: false,
        __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'true',
      })
    ]
  },
  transpileDependencies: [
    'quasar',
    'vuex-composition-helpers'
  ],
}
