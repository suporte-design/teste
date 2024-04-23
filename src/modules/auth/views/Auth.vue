<template>
  <div class="auth-content">
    <div class="auth window-width row justify-center items-center">
      <q-card class="default-rounded q-ma-md">
        <q-card-section class="text-center">
          <q-img width="140px" :src="logo" />
        </q-card-section>
        <router-view></router-view>
      </q-card>
    </div>
  </div>
</template>
<script>
export default {
  name: "Auth",
};
</script>
<script setup>
  import { useGetters } from "vuex-composition-helpers";
  import { useRoute } from "vue-router";
  import { useQuasar } from "quasar";
  import { onMounted } from 'vue'
  // import { flipPWA } from "../../../pwa";
  // import infoPwa from "../../../pwa/components/infoPwa.vue";
  
  const route = useRoute();
  const $q = useQuasar();
  // const pwa = new flipPWA()

  const { partner, logo } = useGetters({
    partner: "partner/getPartner",
    logo: "partner/getPartnerParentLogo",
  });

  onMounted(() => {
    // setTimeout( async () => {
    //   if ( flipPWA.promptInstall ) {
    //     try {
    //       await pwa.addListeners();
          
    //       setTimeout(() => {
    //         $q.dialog({
    //           component: infoPwa,
    //           persistent: true,
    //           componentProps: {
    //             install: async () => {
    //               pwa.install()
    //             }
    //           }
    //         })
    //       })
    //     } catch (error) {
    //       console.log('Error PWA INIT', error)
    //     }
    //   }
    // }, 2500)
    
    if (route.query.message) {
      $q.notify({
          progress: true,
          position: "top",
          timeout: 10000,
          avatar: partner.logo_foto || partner.logo,
          type: "info",
          message: route.query.message,
      });
    }
  })
</script>
<style lang="scss" scoped>
.auth {
  width: 100%;
  min-height: 100vh;
  height: 100%;
}
.desktop {
  .auth {
    background: #f0f0f0;
    .q-card {
      width: 100%;
      max-width: 480px;
      box-shadow: 0 2px 8px rgb(0 0 0 / 8%);
    }
  }
}
.mobile {
  .auth {
    align-items: normal;
    background: #f0f0f0;
    .q-card {
      width: 100%;
      box-shadow: none;
      margin: 0;
    }
  }
}
:root {
  --q-negative: #f16192;
}

html {
  overflow-x: hidden;
}
</style>