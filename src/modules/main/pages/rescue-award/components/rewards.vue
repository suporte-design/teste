<template>
<div class="bg-white default-rounded default-card-border">
  <div class="row justify-around q-ma-lg q-pt-lg q-pb-lg">
    <reward
            title="Voucher"
            receiver="R$ 3.025,00 + 10% = R$ 3.250,00"
            type="1"
            :descriptions="[
                'O valor financeiro será liberado a partir de ',
                'No caso de pagamento financeiro são descontados os impostos e taxas',
                'Garanta que sua conta corrente esta cadastrada corretamente']" />

    <reward
        title="Giftcard"
        receiver="R$ 3.250,00"
        type="2"
        :descriptions="[
            'O valor financeiro será liberado a partir de ',
            'No caso de pagamento financeiro são descontados os impostos e taxas',
            'Garanta que sua conta corrente esta cadastrada corretamente']" />
    <reward
        title="Dinheiro"
        receiver="R$ 3.250,00"
        type="3"
        :descriptions="[
            'O valor financeiro será liberado a partir de ',
            'No caso de pagamento financeiro são descontados os impostos e taxas',
            'Garanta que sua conta corrente esta cadastrada corretamente']" />
  </div>
</div>
</template>
<script>
import Reward from "./reward";
export default {
  components: {Reward}
}
</script>