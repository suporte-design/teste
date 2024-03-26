<template>
  <DashAreaComponent title="Meus cupons" :titleBorder="false">
    <q-list bordered v-if="allCupons.length > 1">
      <q-item v-for="(cupon, i) in allCupons" :key="i">
        <q-item-section avatar top>
          <img
            :src="cupon.parceiro.logo_foto_link"
            style="width: 90px; height: 35px;"
          />
        </q-item-section>

        <q-item-section>
          <q-item-label lines="1">{{
            `${formatVoucherDescription(
              cupon.discount,
              cupon.type_discount
            )} | CÓD: ${cupon.number.toUpperCase()}`
          }}</q-item-label>
        </q-item-section>

        <q-item-section side>
          <q-icon
            name="share"
            color="black"
            class="share-icon"
            @click="nativeShare('Cupom', cupon.number)"
          />
        </q-item-section>
      </q-item>
    </q-list>
    <div
      class="row text-center justify-center q-ma-lg q-mt-md"
      v-if="allCupons.length == 1"
    >
      <voucher-icon
        :value="allCupons[0].discount"
        :type="allCupons[0].type_discount"
      />
      <p class="q-mt-md full-width voucher-code">
        CÓD: {{ allCupons[0].number }}
      </p>
      <q-btn
        label="Compartilhar"
        icon="share"
        class="text-white"
        color="black"
        @click="nativeShare('Cupom', allCupons[0].number)"
      />
    </div>
    <div
      class="row text-center justify-center q-ma-lg q-mt-xl"
      v-if="allCupons.length == 0"
    >
      <voucher-icon :value="'--'" :type="''" />
      <p class="q-ma-lg full-width voucher-code">
        Não há cupons disponíveis
      </p>
    </div>
  </DashAreaComponent>
</template>

<script>
import VoucherIcon from "@/modules/main/components/voucherIcon";
import DashAreaComponent from "./DashAreaComponent.vue";
import { nativeShare } from "@/shared/helpers/navigatorHelpers";

export default {
  name: "MyVouchersComponent",

  components: { DashAreaComponent, VoucherIcon },

  props: {
    allCupons: Array,
  },

  setup() {
    const formatVoucherDescription = (value, type) => {
      if (type === "percent") {
        return `${value}% OFF`;
      }
      return `R$ ${value} OFF`;
    };

    return { formatVoucherDescription, nativeShare };
  },
};
</script>

<style scoped>
.share-icon {
  cursor: pointer;
}
.voucher-code {
  font-size: 1.2em;
  color: #5d5d5d;
}
</style>
