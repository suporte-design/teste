<template>
  <div class="row " :class="$q.screen.gt.sm ? 'q-mx-md':''">
    <q-card class="q-pa-md q-mb-md col-12 ">
      <div
        align="right"
        class="text-blue-7 linkStyle q-pr-md"
        style="cursor:pointer"
      >
        <router-link :to="{ name: 'account.personal-info' }">
          {{$t("my_points.reward_pre_paid_card.edit")}}
        </router-link>
      </div>
      <div
        v-if="partner.pf_pj == 'PF'"
        :class="$q.screen.gt.xs ? 'row justify-left q-ml-xl':''"
        style="font-size:13pt"
      >
        <div class="q-pa-sm">
          <div v-for="(item, i) in pfPartner" :key="i">
            <span class="text-weight-bold"
              >{{ $t(`my_points.reward_pre_paid_card.pf.${i}`) }}:</span
            >
            {{ item }} <br />
          </div>
        </div>
        <div  :class="$q.screen.gt.xs ? 'q-ml-xl':'q-pa-sm'">
          <div v-for="(item, i) in address" :key="i">
            <span class="text-weight-bold"
              >{{ $t(`my_points.reward_pre_paid_card.address.${i}`) }}:</span
            >
            {{ item }} <br />
          </div>
        </div>
      </div>
      <div v-if="partner.pf_pj == 'PJ'">
        <div class="q-pa-sm">
          <div v-for="(item, i) in pjPartner" :key="i">
            <span class="text-weight-bold"
              >{{ $t(`my_points.reward_pre_paid_card.pf.${i}`) }}:</span
            >
            {{ item }} <br />
          </div>
        </div>
        <div class="q-ml-xl">
          <div v-for="(item, i) in address" :key="i">
            <span class="text-weight-bold"
              >{{ $t(`my_points.reward_pre_paid_card.address.${i}`) }}:</span
            >
            {{ item }} <br />
          </div>
        </div>
      </div>
    </q-card>
  </div>
  <div class="">
    <q-card
      class="q-pa-md q-mb-md  bg-yellow-4 text-justify  row no-wrap"
      bordered
      :class="$q.screen.gt.sm ? 'q-mx-md':''"
    >
      <div>
        <q-icon name="warning" style="font-size: 16pt" class="q-pr-sm" />
      </div>
      <div>
        {{$t("my_points.reward_pre_paid_card.disclaimer2")}}
      </div>
    </q-card>
  </div>
</template>
<script>
import { useGetters } from "vuex-composition-helpers";
import { defineComponent, onMounted } from "vue";

export default defineComponent({
  name: "prePaidCardInformation",
  props: {
    partnerDataPf: {
      type: Object,
      required: true,
    },
  },
  setup() {
    const { partner } = useGetters({
      partner: "account/getPartnerAccount",
    });

    const pfPartner = {
      name: partner.value.nome,
      cpf: partner.value.pf_cpf,
      gender: partner.value.sexo == 1 ? "Masculino" : "Feminino",
      phone: partner.value.celular,
      email: partner.value.email_principal,
    };

    const pjPartner = {
      social: partner.value.pj_razaosocial,
      cnpj: partner.value.pj_cnpj,
      email: partner.value.email_principal,
      phone: partner.value.celular,
    };

    const address = {
      cep: partner.value.end_cep,
      street: partner.value.end_rua,
      number: partner.value.end_numero,
      district: partner.value.end_bairro,
      complement: partner.value.end_complemento,
      stateAndcity: partner.value.end_cidade + " - " + partner.value.end_uf,
    };

    onMounted(() => {
      partner;
    });

    return {
      address,
      pjPartner,
      pfPartner,
      partner,
    };
  },
});
</script>
<style scoped>
.linkStyle:hover {
  text-decoration: underline;
}
.warningCardStyle {
  max-height: 50% !important;
}
</style>
