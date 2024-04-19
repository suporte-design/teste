<template>
  <router-view></router-view>
</template>

<script>
  // import store from './pwa/store/index.js';
  import { flipPWA } from './pwa/index.js';
  import { useStore } from 'vuex-composition-helpers';

  console.log('FLIP PWA');

  export default {
    setup() {
      const store = useStore();

      const dispatchMutation = (event) => {
        store.commit('pwa/SET_INSTALLATION_STATUS', event)
      }

      return {
        dispatchMutation
      }
    },
    mounted() {
      window.addEventListener('beforeinstallprompt', (event) => {
          event.preventDefault()
          console.log('Before install event', event)
          flipPWA.promptInstall = event
          this.dispatchMutation(event)
        })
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