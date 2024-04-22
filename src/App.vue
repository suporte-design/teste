<template>
  <router-view></router-view>
</template>

<script>
  // import store from './pwa/store/index.js';
  import { flipPWA } from './pwa/index.js';
  import { useStore } from 'vuex-composition-helpers';
  import { Cookies, useQuasar, Platform } from 'quasar';

  // alert('Teste 23')

  export default {
    setup() {
      const store = useStore();
      const $q = useQuasar();

      const dispatchMutation = (event) => {
        store.commit('pwa/SET_INSTALLATION_STATUS', event)
      }

      return {
        dispatchMutation,
        store,
        $q
      }
    },
    
    mounted() {
      alert('Teste 3')
      const pwa = new flipPWA(this.$q, this.store, Platform);

      window.addEventListener('beforeinstallprompt', (event) => {
          event.preventDefault()
          alert('Before Install Dispatch')
          flipPWA.promptInstall = event
          this.dispatchMutation(event)
      })

      if ( pwa.isApple() && flipPWA.siteOpenedByPwa() ) {
        Cookies.set('pwa-installed', true, {
          expires: 7
        })
      }
    }
  }
</script>
<style>
.fade-enter-active, .fade-leave-active {
  transition: opacity 2s;
}
.fade-enter, .fade-leave-to {
  opacity: 0;
}
</style>