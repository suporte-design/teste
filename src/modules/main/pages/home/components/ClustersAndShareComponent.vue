<template>
  <div v-if="!in_request">
    <div
      class="row container align-items-center"
      :class="{
        'container-opened': openedOrClosed,
        'container-closed': !openedOrClosed,
      }"
    >
      <div
        class="col-12 col-md-5"
        :class="{
          'q-mb-md': $q.screen.width <= 800,
        }"
      >
        <span v-if="$q.screen.width <= 800">Compartilhe:</span>
        <div
          :class="{
            'q-mt-sm': $q.screen.width <= 800,
          }"
        >
          <span v-if="$q.screen.width > 800">Compartilhe:</span>

          <q-btn
            dense
            outline
            color="black"
            class="q-ml-sm q-mr-sm"
            :label="getVoucher.number"
            icon="sell"
            icon-right="content_copy"
            :class="{
              'full-width': $q.screen.width <= 800,
            }"
            @click="copy(getVoucher.number)"
          />
          <q-btn
            dense
            outline
            color="black"
            class="q-ml-sm q-mr-sm"
            :label="partner_slug"
            icon="store"
            icon-right="content_copy"
            :class="{
              'full-width q-mt-sm': $q.screen.width <= 800,
            }"
            @click="copy(link_store)"
          />
        </div>
      </div>
      <div class="col-12 col-md-7 text-right" @click="toggleOpen">
        Você está no nível:
        <q-img
          class="cluster-container-img"
          :src="getClusterAndShareData.current_cluster_icon"
        />
        <b>{{ getClusterAndShareData.current_cluster_label }}</b>
        <q-icon
          :name="'keyboard_arrow_' + (openedOrClosed ? 'up' : 'down')"
          class="arrow q-mr-auto q-ml-md"
        />
      </div>
    </div>
    <div
      class="row dropdown-container align-items-center"
      v-if="openedOrClosed"
    >
      <div
        class="row col-12"
        :class="{
          'q-col-gutter-md': $q.screen.width > 768,
        }"
      >
        <div class="col-12 col-md-2 text-center">
          <ClusterItemComponent
            :icon="getClusterAndShareData.current_cluster_icon"
            :label="getClusterAndShareData.current_cluster_label"
            :explain="getClusterAndShareData.current_cluster_explain"
          />
        </div>
        <div
          class="col"
          :class="{
            'q-mt-lg q-pr-md q-pl-md': $q.screen.width > 768,
            'q-mt-md q-pr-xs q-pl-xs': $q.screen.width <= 768,
          }"
        >
          <div class="row">
            <div v-if="$q.screen.width > 768">
              <b>Realize vendas</b> para ir ao próximo nível
            </div>
            <div class="q-ml-auto" v-html="getClusterAndShareData.message_1" />
          </div>
          <q-linear-progress
            size="20px"
            color="grey"
            class="q-mt-sm default-rounded"
            :value="getClusterAndShareData.cluster_reaching"
          />
          <div class="row q-mt-md" v-if="$q.screen.width > 768">
            <div>
              <b class="know-more-link"> Conheça mais sobre os níveis </b>
            </div>
            <div class="q-ml-auto" v-html="getClusterAndShareData.message_2" />
          </div>
        </div>
        <div
          class="col-12 col-md-2 text-center"
          :class="{
            'q-mt-md': $q.screen.width <= 768,
          }"
        >
          <ClusterItemComponent
            :type="'next'"
            :icon="getClusterAndShareData.next_cluster_icon"
            :label="getClusterAndShareData.next_cluster_label"
            :explain="getClusterAndShareData.next_cluster_explain"
          />
        </div>
        <div v-if="$q.screen.width <= 768">
          <div
            class="text-justify q-mt-lg"
            style="font-size: 12pt"
            v-html="getClusterAndShareData.message_2"
          />

          <div class="q-mt-lg">
            <b class="know-more-link"> Conheça mais sobre os níveis </b>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import ClusterItemComponent from "./ClusterItemComponent.vue";
import { notifySuccess } from "@/shared/helpers/notify";
import { copyToClipboard } from "quasar";
import { onMounted, ref } from "vue";

const { useActions, useGetters } = createNamespacedHelpers("home");
const partnerStore = createNamespacedHelpers("partner");
const authStore = createNamespacedHelpers("auth");

const { fetchClusterAndShare } = useActions(["fetchClusterAndShare"]);
const { getClusterAndShareData, getVoucher } = useGetters([
  "getClusterAndShareData",
  "getVoucher",
]);

const { link_store } = partnerStore.useGetters({
  link_store: "getStoreLink",
});

const { partner_slug } = authStore.useGetters({
  partner_slug: "userSlug",
});

const in_request = ref(true);
const openedOrClosed = ref(false);

const toggleOpen = () => (openedOrClosed.value = !openedOrClosed.value);

const copy = (value) => {
  notifySuccess("Copiado para a área de transferência");
  copyToClipboard(value);
};

onMounted(() =>
  fetchClusterAndShare().finally(() => (in_request.value = false))
);
</script>

<style scoped lang="scss">
$white: #ffffff;
$black: #1d1e2c;

.container {
  background-color: $white;
  color: $black;
  cursor: pointer;
  padding: 20px;
}

.container-opened {
  border-radius: 10px 10px 0 0;
}

.container-closed {
  border-radius: 10px;
}

.dropdown-container {
  background-color: $white;
  color: #000;
  border-radius: 0 0 10px 10px;
  border-top: 1px solid #e0e0e0;
}

.arrow {
  font-size: 30px;
  color: $black;
}

.badge-radius {
  border-radius: 15px;
}

.know-more-link {
  cursor: pointer;
  border-bottom: 1px solid $black;
}

.know-more-link:hover {
  color: rgb(92, 92, 92);
  border-bottom: 1px solid rgb(92, 92, 92);
}

.cluster-container-img {
  width: 30px;
  height: 30px;
  padding: 10px;
}

@media (max-width: 767px) {
  .arrow {
    justify-content: center;
  }
  .dropdown-container {
    padding: 20px 20px;
  }
}

@media (min-width: 768px) {
  .arrow {
    justify-content: flex-end;
  }
  .dropdown-container {
    padding: 10px 30px 20px 30px;
  }
}
</style>
