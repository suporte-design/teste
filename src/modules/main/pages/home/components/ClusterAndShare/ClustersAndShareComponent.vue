<template>
  <div v-if="hasOnlyCoupon">
    <div
      class="row container align-items-center"
      :class="{
        'container-opened': openedOrClosed,
        'container-closed': !openedOrClosed,
      }"
    >
      <div
        class="col-12"
        v-if="isCopyActionsEnabled"
        :class="{
          'col-md-7': $q.screen.width > 1400,
          'col-md-8': $q.screen.width <= 1400,
          'q-mb-md': $q.screen.width <= 800,
        }"
      >
        <span v-if="$q.screen.width <= 800">Copie e Compartilhe:</span>
        <div
          :class="{
            'q-mt-sm': $q.screen.width <= 800,
          }"
        >
          <span v-if="$q.screen.width > 800" class="q-mr-sm"
            >Copie e Compartilhe:</span
          >
          <CopyActions :displaysClusteredParts="displaysClusteredParts" />
        </div>
      </div>
      <div
        class="col-12 text-right q-mt-xs level-description"
        :class="{
          'col-md-5': $q.screen.width > 1400 && isCopyActionsEnabled,
          'col-md-4': $q.screen.width <= 1400 && isCopyActionsEnabled,
        }"
        @click="toggleOpen"
      >
        <div v-if="displaysClusteredParts?.show_level && clusterLevel">
          <span>Você está no nível:</span>
          <q-img
            class="cluster-container-img"
            :src="getCluster.icon_asset_or_url"
          />
          <b v-text="clusterLevel" class="cluster-level" />
        </div>
        <q-icon
          v-if="canShowLevelDetails"
          :name="'keyboard_arrow_' + (openedOrClosed ? 'up' : 'down')"
          class="arrow"
        />
      </div>
    </div>
    <div
      class="row dropdown-container align-items-center"
      v-if="openedOrClosed"
    >
      <div class="q-mb-md" v-if="$q.screen.width <= 768">
        <b>Realize vendas para atingir o próximo nível</b>
      </div>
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
          class="col progress-font-size"
          :class="{
            'q-mt-lg q-pr-md q-pl-md': $q.screen.width > 768,
            'q-mt-md q-pr-xs q-pl-xs': $q.screen.width <= 768,
          }"
        >
          <div class="row">
            <div v-if="$q.screen.width > 768">
              <b>Realize vendas</b> para atingir o próximo nível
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
            <div v-if="$q.screen.width > 1140">
              <b class="know-more-link" @click="openDialog = true">
                Conheça mais sobre os níveis
              </b>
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
      </div>
      <div v-if="$q.screen.width <= 1140">
        <div
          style="font-size: 9.5pt"
          v-if="$q.screen.width <= 768"
          class="text-justify q-mt-lg"
          v-html="getClusterAndShareData.message_2"
        />

        <div class="q-mt-lg">
          <b class="know-more-link" @click="openDialog = true">
            Conheça mais sobre os níveis
          </b>
        </div>
      </div>
    </div>
    <ClusterPartnerInfoDialog
      v-model="openDialog"
      :rules="getClusterAndShareData.cluster_bullets_rules"
    />
  </div>
</template>
<script setup>
import { useGetters, useActions } from "vuex-composition-helpers";
import ClusterPartnerInfoDialog from "./ClusterPartnerInfoDialog.vue";
import ClusterItemComponent from "./ClusterItemComponent.vue";
import CopyActions from "./CopyActions.vue";
import { computed, ref, watch } from "vue";

const { params, getCluster, getClusterAndShareData, getVoucher, getUser } =
  useGetters({
    params: "account/getParams",
    getCluster: "auth/getCluster",
    getClusterAndShareData: "home/getClusterAndShareData",
    getVoucher: "home/getVoucher",
    getUser: "auth/getUser",
  });

const { fetchClusterAndShare, fetchClusterPartnerInfo } = useActions({
  fetchClusterAndShare: "home/fetchClusterAndShare",
  fetchClusterPartnerInfo: "home/fetchClusterPartnerInfo",
});

const openDialog = ref(false);
const openedOrClosed = ref(false); // Controla o estado do collapse ( Aberto ou Fechado )
const displaysClusteredParts = ref(null);
const hasClusterInfoData = ref(false);

const clusterLevel = computed(() => getCluster.value?.description);

/**
 * Verifica se apenas o cluster e o cupom devem ser exibido.
 */
const isExclusiveClusterAndCouponEnabled = computed(() => {
  const cluster = displaysClusteredParts.value;

  return (
    cluster?.show_bar &&
    cluster?.show_cupom &&
    !cluster?.show_store &&
    !cluster?.show_level_detail &&
    !cluster?.show_level
  );
});

const hasOnlyCoupon = computed(() => {
  /* Se tiverem mais partes habilitadas para exibição ( show_store, show_level etc ), mostra o Cluster */
  if (!isExclusiveClusterAndCouponEnabled.value) return true;

  /** Se tiver apenas o cupom habilitado para exibição, checa se tem um cupom disponivel para o influ
   * se tiver retorna True e exibe o Cluster, caso contrário retorna False e n exibe o Cluster
   */
  return isExclusiveClusterAndCouponEnabled.value && getVoucher.value?.number;
});

/**
 * Determina se as ações de cópia e loja devem ser habilitadas.
 *
 * Esta propriedade verifica se `show_cupom` ou `show_store`
 * estão ativados dentro de `displaysClusteredParts`.
 *
 * @returns {boolean} Retorna `true` se pelo menos uma das opções
 * (`show_cupom` ou `show_store`) estiver ativada; caso contrário, retorna `false`.
 */
const isCopyActionsEnabled = computed(
  () =>
    displaysClusteredParts.value?.show_cupom ||
    displaysClusteredParts.value?.show_store
);

/**
 * Verifica se os detalhes dos niveis podem ser exibidos.
 *
 * A exibição dos detalhes é permitida se:
 * 1. A empresa habilitou a exibição de 'show_level_detail' no admin.
 * 2. 'fetchClusterPartnerInfo' retornou com sucesso os dados com detalhes.
 * 3. O parâmetro 'cluster_update_automatic' do parceiro é igual a 1.
 *
 * Isso permite a expansão do collapse (para exibir os detalhes dos níveis) e a exibição da seta.
 *
 * @returns {boolean} `true` se os detalhes do nível podem ser exibidos, caso contrário, `false`.
 */
const canShowLevelDetails = computed(
  () =>
    displaysClusteredParts.value?.show_level_detail &&
    getUser.value?.partner?.cluster_update_automatic == 1 &&
    hasClusterInfoData.value
);

watch(
  params,
  (newValue) => {
    displaysClusteredParts.value = newValue?.show_dash_bar?.value;

    if (canShowLevelDetails.value) {
      fetchClusterPartnerInfo();
      fetchClusterAndShare();
    }
  },
  { deep: true, immediate: true }
);

//METHODS
const toggleOpen = () => {
  if (canShowLevelDetails.value) {
    openedOrClosed.value = !openedOrClosed.value;
  }
};
</script>

<style scoped lang="scss">
$white: #ffffff;
$black: #1d1e2c;

.container {
  background-color: $white;
  color: $black;
  cursor: pointer;
  padding: 20px;
  display: grid;
  justify-content: space-between;
  flex-wrap: nowrap;
}

.level-description {
  display: flex;
  align-items: center;
  justify-self: self-end;
  justify-content: end;
}

.level-description > div {
  display: contents;
  align-items: center;
}

.cluster-level {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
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

.width-fit {
  width: fit-content !important;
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
  margin: 0px 5px;
}

@media (max-width: 767px) {
  .cluster-container-img :deep(.q-img__image--loaded) {
    object-fit: contain !important;
  }

  .level-description {
    flex: 1;
  }

  .level-description span {
    line-height: 1.3;
  }

  .arrow {
    justify-content: center;
  }

  .dropdown-container {
    padding: 20px 20px;
  }
}

@media (min-width: 812px) {
  .container {
    display: flex;
  }

  .container > div:last-child {
    display: flex;
    justify-content: flex-end;
  }

  .arrow {
    justify-content: flex-end;
    margin-right: 0%;
    margin-left: 10px;
  }

  .dropdown-container {
    padding: 10px 30px 20px 30px;
  }

  .level-description > div span {
    white-space: nowrap;
  }
}
</style>
