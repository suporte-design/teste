<template>
  <q-dialog transition-show="rotate" transition-hide="rotate">
    <q-card class="q-pa-lg" style="width: 1280px; max-width: 90vw">
      <q-bar class="bg-white">
        <p class="q-mt-lg text-uppercase text-weight-bold text-grey">
          Conheça os níveis
        </p>
        <q-space />
        <q-btn color="black" dense flat icon="close" v-close-popup>
          <q-tooltip class="bg-black text-white">{{
            $t("global.close")
          }}</q-tooltip>
        </q-btn>
      </q-bar>
      <hr class="q-mb-lg q-mt-lg q-mr-lg q-ml-lg" />

      <div
        class="q-ml-md"
        style="cursor: pointer"
        @click="openedOrClosed = !openedOrClosed"
      >
        <b class="text-uppercase">Conheça as regras </b>
        <q-icon
          style="font-size: 15pt; margin-top: -2px"
          :name="'keyboard_arrow_' + (openedOrClosed ? 'up' : 'down')"
          class="arrow q-mr-auto q-ml-xs"
        />
        <div v-if="openedOrClosed">
          <ul
            :class="{
              'mobile-list': $q.screen.width <= 800,
            }"
          >
            <li>As vendas serão zeradas ao final do período;</li>
            <li>
              Somente na primeira vez que alcançar o período, você ganhará o
              prêmio em cupom associado ao período;
            </li>
            <li>
              O premio será enviado no seu e-mail cadastral um dia após a
              finalização do período;
            </li>
          </ul>
        </div>
      </div>

      <div class="row q-mt-lg">
        <div
          class="col-12 col-md-4"
          v-for="(cluster, i) in getClusterPartnerInfo"
          :key="i"
        >
          <q-card
            flat
            class="full-height"
            :class="{
              'q-pa-sm q-pt-lg': $q.screen.width <= 800,
              'q-pa-md': $q.screen.width > 800,
            }"
          >
            <q-bar class="bg-white" style="margin-inline: -10px">
              <q-badge
                color="pink-2"
                class="q-pr-md q-pl-md q-pt-sm q-pb-sm"
                style="border-radius: 20px"
              >
                <q-img :src="cluster.icon" style="width: 20px; height: 20px" />
                <span class="text-weight-bold text-black q-ml-xs">{{
                  cluster.description
                }}</span>
              </q-badge>
              <q-space />
              <q-icon
                dense
                flat
                size="md"
                :color="cluster.is_block ? 'grey' : 'green'"
                :name="cluster.is_block ? 'lock' : 'lock_open'"
              />
            </q-bar>

            <p style="font-size: 11.5pt" class="q-mt-md">
              {{ cluster.short_explain }}
            </p>
            <q-linear-progress
              size="20px"
              color="grey"
              :value="cluster.percent"
              class="q-mt-md"
              style="border-radius: 10px"
            />
            <div class="text-right q-mt-xs">
              {{
                formatRange(
                  cluster.init_billing_range,
                  cluster.end_billing_range
                )
              }}
            </div>
          </q-card>
        </div>
      </div>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { ref } from "vue";

const { useGetters } = createNamespacedHelpers("home");

const { getClusterPartnerInfo } = useGetters(["getClusterPartnerInfo"]);
const openedOrClosed = ref(false);

function formatToRealBR(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

const formatRange = (init, end) => {
  return `${formatToRealBR(init)} até ${formatToRealBR(end)}`;
};
</script>

<style scoped lang="scss">
.mobile-list {
  margin-left: -25px;
  text-align: justify;
}

.mobile-list li {
  margin-top: 5px;
}
</style>
