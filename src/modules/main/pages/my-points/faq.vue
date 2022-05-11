<template>
  <q-page>
      <div class="points-info-container column justify-around q-mb-lg">
        <title-group class="desktop-container container-limited-60" icon="money" title="COMO EU GANHO MEUS CRÉDITOS?"></title-group>
        <span class="sub-title-info desktop-container container-limited-60">Diferentes ações geram créditos para você na plataforma. <br class="break-line"/>( 1 crédito = R$ 1,00)</span>
        <title-group class="desktop-container container-limited-60" icon="percent" title="PERCENTUAL NA VENDA"></title-group>
        <div class="row justify-around">
          <div class="column col-12 col-lg-6">
            <span class="sub-title-info desktop-container container-limited-60">A cada venda na plataforma você ganha créditos</span>
            <div class="points-info-field">{{ `Seu percentual é de ${pri}%` }}</div>
          </div>
          <div class="column col-12 col-lg-6">
            <span class="sub-title-info desktop-container container-limited-60" v-if="sec > 0">Você também ganha, se as pessoas que você indicou venderem</span>
            <div class="points-info-field" v-if="sec > 0">{{ `Seu percentual de indicação é de ${sec}%` }}</div>
          </div>
        </div>
        <span class="card-border-bottom"></span>
      </div>
      <div class="points-info-container q-pb-md q-mb-lg" v-if="clusters.length > 0">
        <title-group class="desktop-container container-limited-60" icon="calendar" title="COMO FUNCIONA A TABELA?"></title-group>
        <span class="sub-title-info desktop-container container-limited-60 span-text">
          Quanto mais você vende, maior seu percentual de ganho! Se você acumular nos últimos 3 meses o valor de vendas abaixo você pode ter um upgrade de faixa.
        </span>
        <div class="row justify-around">
          <card-points
            v-for="item in clusters"
            :key="item.id"
            :level="item.description"
            :backgroundColor="item.color_front"
            :color="item.color"
            :percent="`${parseInt(item.percent_default)}%`"
            :initial="item.init_billing_range"
            :final="item.final_billing_range"
            :clusterId="item.id"
            :clusterPartnerId="partner.cluster_id === null ? clusters[0].id :  partner.cluster_id"
          />
        </div>
        <span class="sub-title-info desktop-container container-limited-60 info-text-card-point q-mt-lg flex justify-center" v-if="splitException.length">
          (*) Alguns produtos podem ter percentual comissão menores ou zerados devido a condições comerciais dos fabricantes, consulte o FAQ para maiores informações
        </span>
        <span class="card-border-bottom"></span>
      </div>
      <div class="points-info-container q-pb-md" v-if="faqQuestions !== null && faqQuestions.length > 0">
        <title-group class="desktop-container container-limited-60" icon="grafic" title="COMO GANHAR MAIS CRÉDITOS?"></title-group>
        <span class="sub-title-info desktop-container container-limited-60">Preparamos outras ações para você receber ainda mais créditos</span>
        <div class="desktop-container container-limited-80 row justify-around">
          <card-reward
            v-for="faq in faqQuestions"
            :key="faq.id"
            :title="faq.trigger_select.description"
            :subTitle="faq.trigger_select.helper"
            :label="faq.trigger_select.tip === null ? '' : faq.trigger_select.tip"
          />
        </div>
      </div>
  </q-page>
</template>
<script>

import CardPoints from "./components/CardPoints";
import CardReward from "./components/CardReward";
import {createNamespacedHelpers} from "vuex-composition-helpers";
import TitleGroup from './components/TitleGroup.vue';
import {ref, onMounted} from "vue";
const {useActions, useGetters} = createNamespacedHelpers('my_points')
export default {
  components: {
    CardPoints,
    TitleGroup,
    CardReward
  },
  setup(){
    let pri = ref('')
    let sec = ref('')
    let clusters = ref('')
    let splitException = ref('')
    let faqQuestions = ref(null)
    let partner = ref(null)
    const { fetchCommission } = useActions(['fetchCommission']),
          { getCommission } = useGetters({
            getCommission: 'getCommission'
          }),
          { fetchSplitExceptions } = useActions(['fetchSplitExceptions']),
          { getSplitExceptions } = useGetters(['getSplitExceptions']),
          { fetchPartner } = useActions(['fetchPartner']),
          { getPartner } = useGetters(['getPartner']),
          { fetchSplitClusters } = useActions(['fetchSplitClusters']),
          { getCluster } = useGetters(['getCluster']),
          { fetchFaqQuestions } = useActions(['fetchFaqQuestions']),
          { getFaqQuestions } = useGetters(['getFaqQuestions'])

    onMounted(async () => {
      await fetchCommission()
      pri.value = parseInt(getCommission.value[0].fixed_percent)
      sec.value = parseInt(getCommission.value[1].fixed_percent)
      await fetchSplitClusters()
      clusters.value = getCluster.value
      await fetchFaqQuestions()
      faqQuestions.value = getFaqQuestions.value
      await fetchPartner()
      partner.value = getPartner.value
      await fetchSplitExceptions()
      splitException.value = getSplitExceptions.value
    })

    return {
      getCommission,
      pri,
      sec,
      clusters,
      splitException,
      faqQuestions,
      partner
    }
  },
}
</script>

<style lang="scss">
body {
  background-color: #F7F7F7 !important;
}

.card-border-bottom {
  width: 120%;
  height: 4px;
  position: absolute;
  bottom: -5%;
  left: 50%;
  transform: translateX(-50%);
  background-color: #00000033;
}

.page-title {
  font-size: 1.8rem;
  color: #5c5c5c;
}

.title-container {
  width: 70%;
  font-size: 1.6rem;
  margin: 0 auto;
  display: block;
}

.text-grey-info-card {
  color: #707070;
  font-size: 1.4rem;
  font-weight: 500;
}

body #app {
  overflow-x: hidden;
}

.points-info-container {
  width: 100%;
  position: relative;
  margin-bottom: 2rem;
}

.title-info:nth-child(1) {
  font-size: 1.2rem;
}

.sub-title-info {
  padding: 1rem 0;
  font-size: 0.9rem;
  font-weight: 500;
  color: #000000cc;
  display: flex;
  text-align: justify;
}

.points-info-field {
  width: 100%;
  height: 4.5rem;
  margin: 0 0 1rem 0;
  background-color: #FF770E;
  border: none;
  border-radius: 15px;
  box-shadow: none;
  color: white;
  font-size: 1.4rem;
  text-align: center;
  padding: 1rem 0 0;
  &::placeholder {
    text-align: center;
    font-size: 1.1rem;
    font-weight: 600;
    color: #00000077;
  }
  &:disabled {
    background-color: #FF770E;
  }
}

.span-text {
  font-size: 0.95rem;
  display: block;
}

@media (min-width: 700px) {
  .points-info-field {
    width: 87%;
    margin: 0 auto 0 3rem;
  }

  .sub-title-info {
    font-size: 1.5rem !important;
  }

  .info-text-card-point {
    width: 87%;
    margin: 1.5rem auto;
  }

  .container-limited-60 {
    margin: auto 0 auto auto;
    width: 93%;
  }
}

@media (min-width: 1200px) {
  .points-info-container {
    padding-bottom: 2rem; 
  }

  .points-info-field {
    width: 50%;
    margin: 0 auto 0 5rem;
  }

  .break-line {
    display: none;
  }

  .sub-title-info {
    font-size: 1.4rem !important;
  }

  .container-limited-60 {
    width: 100%;
    margin: 1rem;
  }

  .container-limited-80 {
    width: 90%;
  }

  .desktop-container {
    margin-left: 5rem !important;
  }
}
</style>