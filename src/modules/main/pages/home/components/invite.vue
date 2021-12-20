<template>
  <div
    v-if="in_request"
    class="
      full-width full-height
      bg-grey-3
      relative-position
      column
      justify-between
    "
  >
    <q-skeleton
      class="absolute-top"
      width="100%"
      height="100%"
      animation="blink"
    />
    <q-skeleton type="text" width="150px" />
    <div class="justify-center full-width row items-center">
      <q-skeleton type="QAvatar" size="10em" />
    </div>
    <div class="row justify-around no-padding">
      <q-skeleton width="100%" height="40px" />
    </div>
  </div>
  <div
    v-else
    class="card-invite row justify-between q-pa-md bg-white text-ds-grey"
  >
    <page-title
      class="q-mb-lg"
      :title="'Voce tem ' + maxValue + ' convites'"
      tooltip="https://www.youtube.com/embed/KiF4pyDHciQ"
    >
    </page-title>

    <div class="full-width row text-center justify-center q-ma-lg">
      <q-knob
        show-value
        font-size="16px"
        class="q-ma-md"
        readonly
        v-model="percent"
        size="180px"
        :thickness="0.03"
        color="blue-grey-4"
        track-color="grey-3"
      >
        <q-item-label style="font-size: 25px">
          {{ valueBase }} / {{ maxValue }}
        </q-item-label>
      </q-knob>
    </div>
    <bar-share :link="signUpRoute.url" class="full-width" color="#79899d" />
  </div>
</template>
<script>
import BarShare from "@/modules/main/components/barShare";
import {ref} from "vue";
import {createNamespacedHelpers, useGetters} from "vuex-composition-helpers";
import {useRouter} from "vue-router";
import PageTitle from "@/modules/main/components/page-title";




const namespacedHelpers = createNamespacedHelpers('home')
export default {
  components: {BarShare,
   PageTitle},

  methods: {

    
  
    getParam() {

                let url = 'http://127.0.0.1:8090/api/v1/parameters/byKeys'
                let configuracao = {
                    method: 'get',
                    body: new URLSearchParams({
                        'keys': 'bonus_invite_help'
                    })
                }
                      fetch(url, configuracao)
                    .then(response => response.json())
                    .then(data => {
                        if(data.token) {
                            document.cookie = 'token='+data.token+';SameSite=Lax'
                        }
                        //dar sequência no envio do form de autenticação por sessão
                        e.target.submit()
                    })   
                }

  }
  },
  setup () {

    const in_request = ref(true)

    const valueBase = ref(0),
        maxValue = ref(0),
        percent = ref(0),
        {invites} = namespacedHelpers.useGetters({
          invites: 'getInvites'
        }), { partner_slug, user_slug } = useGetters({
          partner_slug: 'partner/getPartnerSlug',
          user_slug: 'auth/userSlug',
        })

    const {fetchInvites} = namespacedHelpers.useActions([
        'fetchInvites'
    ])

    const router = useRouter()
    const signUpRoute = router.resolve({
      name: 'sign.up',
      params: {
        slug: partner_slug.value,
      },
      query: {
        indicated_by: user_slug.value
      }
    })

    signUpRoute.url = window.location.origin + signUpRoute.href

    fetchInvites()
        .then( () => {
          if(invites.value){

            valueBase.value = invites.value[0].invitesAccepted
            maxValue.value = invites.value[1].total
            percent.value = ((valueBase.value/maxValue.value) * 100).toFixed(2)

          }
        })
        .finally( () => {
          in_request.value = false
        })

    return {
      signUpRoute,
      in_request,
      maxValue,
      valueBase,
      percent,
      PageTitle

    }
  }
}
</script>
<style scoped>
.card-invite .title {
  text-transform: uppercase;
  font-size: 15px;
}
</style>