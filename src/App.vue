<template>
  <router-view></router-view>
</template>

<script setup>
  // import store from './pwa/store/index.js';
  import { flipPWA } from './pwa/index.js';
  import { useStore } from 'vuex-composition-helpers';
  import { Cookies, useQuasar, Platform } from 'quasar';
  import { getParams } from './shared/helpers/getParams.js';

  const store = useStore();
  const $q = useQuasar();

  const pwa = new flipPWA($q, store, Platform);

  window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault()
      flipPWA.promptInstall = event
      store.commit('pwa/SET_INSTALLATION_STATUS', event)
  })

  if ( getParams('pwa') ) {
    store.commit('pwa/IS_PWA', true)

    if ( pwa.isApple()) {
      Cookies.set('pwa-installed', true, {
        expires: 7
      })
    }
  }
</script>