<template>
  <q-card class="card-points card-points-compacted col-12 col-lg-3" ref="cardPoints">
    <q-card-section class="card-points-header card-points-header-compacted" ref="cardPointsHeader" :style="`background-color: ${backgroundColor}`">
      <div class="row">
        <div class="col-2 column justify-center items-center" v-if="clusterPartnerId === clusterId"><img src="../assets/icons/user-icon.svg" alt="" /></div>
        <div :class="`${clusterPartnerId === clusterId ? 'col-8' : 'col-10 q-pl-md q-my-sm'} column justify-around items-start`">
          <span :class="`${clusterPartnerId === clusterId ? '' : ''} card-points-header-title`">{{level}}</span>
          <span class="card-points-header-subtitle" v-if="clusterPartnerId === clusterId">(Você está aqui)</span>
        </div>
        <div class="col-2 column justify-center items-center" @click="expandsCard()">
          <img src="../assets/icons/down-arrow-icon.svg" alt="" :style="`transform: ${isExpanded === true ? 'rotate(180deg)' : 'rotate(0)' }`" />
        </div>
      </div>
    </q-card-section>
    <q-card-section class="card-points-body" ref="cardPointsBody" style="display: none">
      <div class="row q-py-sm">
        <div class="col-6">Percentual:</div>
        <div class="col-6 text-right">{{ percent }}</div>
      </div>
      <div class="row q-py-sm">
        <div class="col-6">Faixa inicial:</div>
        <div class="col-6 text-right">{{ initial }}</div>
      </div>
      <div class="row q-py-sm">
        <div class="col-6">Faixa final:</div>
        <div class="col-6 text-right">{{ final }}</div>
      </div>
    </q-card-section>
  </q-card>
</template>
<script>
import { ref } from 'vue'
export default {
  props: {
    backgroundColor: {
      type: String,
      default: '#ccc'
    },
    color: {
      type: String,
      default: '#fff'
    },
    level: {
      type: String,
      default: 'Default'
    },
    percent: {
      type: String,
      default: '8%'
    },
    initial: {
      type: String,
      default: 'R$ 0,00'
    },
    final: {
      type: String,
      default: 'R$ 50.000,00'
    },
    clusterId: {
      default: null
    },
    clusterPartnerId: {
      default: null
    },
  },
  setup(){
    let isExpanded = ref(false)
    let cardPoints = ref(null)
    let cardPointsBody = ref(null)
    let cardPointsHeader = ref(null)
    function expandsCard () {
      isExpanded.value = !isExpanded.value
      if (isExpanded.value === true) {
        cardPoints.value.$el.classList.remove('card-points-compacted')
        cardPoints.value.$el.classList.add('card-points-expanded')
        cardPointsHeader.value.$el.classList.remove('card-points-header-compacted')
        cardPointsHeader.value.$el.classList.add('card-points-header-expanded')
        cardPointsBody.value.$el.style.display = 'block'
      } else {
        cardPoints.value.$el.classList.remove('card-points-expanded')
        cardPoints.value.$el.classList.add('card-points-compacted')
        cardPointsHeader.value.$el.classList.remove('card-points-header-expanded')
        cardPointsHeader.value.$el.classList.add('card-points-header-compacted')
        cardPointsBody.value.$el.style.display = 'none'
      }
    }

    return{
      isExpanded,
      expandsCard,
      cardPoints,
      cardPointsBody,
      cardPointsHeader
    }
  }
}
</script>
<style lang="scss" scoped>
.card-points {
  border-radius: 20px;
  margin-top: 2rem;
  box-shadow: 0 0 2px 2px #00000044;
}

.card-points-expanded {
  height: 250px;
}

.card-points-compacted {
  height: 5rem;
}

.card-points-header {
  width: 100%;
  height: 5rem;
  color: white;
}

.card-points-header-compacted {
  border-radius: 20px 20px 20px 20px !important;
}

.card-points-header-expanded {
  border-radius: 20px 20px 0 0 !important;
}

.card-points-header-title {
  font-size: 1.2rem;
  font-weight: 600;
}

.card-points-header-subtitle {
  font-size: 0.8rem;
}

.card-points-body {
  width: 85%;
  height: 65%;
  margin: auto;
}

@media (min-width: 720px) {
  .card-points {
    width: 40%;
  }
}
</style>