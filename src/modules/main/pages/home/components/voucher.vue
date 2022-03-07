<template>
  <div v-if="in_request" class="full-width full-height bg-grey-3 relative-position column justify-between">
    <q-skeleton
      class="absolute-top"
      width="100%"
      height="100%"
      animation="blink"
    />
    <q-skeleton type="text" width="150px" />
    <div class="justify-center full-width row items-center">
      <voucher-icon :skeleton="true" :value="0" />
    </div>
    <div class="row justify-around no-padding">
      <q-skeleton width="100%" height="40px" />
    </div>
  </div>
  <div v-if="voucher" class="card-voucher full-height q-pa-md bg-white text-ds-grey" >
    <div v-if="!voucher" class="title" >{{ $t("dashboard.voucher_title") }}</div>
    <page-title
        :floating="false"
        :title-class="{'title-small': true}"
        :tooltip="partnerVoucherHelp"
        :title='$t("dashboard.voucher_title")'
        class="q-mb-lg"
    >
    </page-title>
    <div class="row text-center justify-center q-ma-lg">
      <p class="full-width q-ma-md">{{ voucher.description }}</p>
      <voucher-icon :value="voucher.discount" />
      <p class="q-ma-lg full-width">{{ voucher.number }}</p>
    </div>
    <bar-share
      :link="getLink(link_store)"
      :title="voucher.number"
      :description="voucher.description"
      :hide-only-link-copy="true"
      color="#79899d"
    />
  </div>
  <div v-else class="card-voucher full-height q-pa-md bg-white text-ds-grey">
    <page-title
        :floating="false"
        :title-class="{'title-small': true}"
        :title='$t("dashboard.voucher_title")'
        class="q-mb-lg"
    >
    </page-title>
    <div class="row text-center justify-center q-ma-lg">
      <p class="full-width q-ma-md">
        {{ $t("dashboard.no_voucher_for_show") }}
      </p>
      <voucher-icon :value="0" />
      <p class="q-ma-lg full-width">{{ $t("dashboard.no_voucher_number") }}</p>
    </div>
  </div>
</template>
<script>
import VoucherIcon from "@/modules/main/components/voucherIcon";
import BarShare from "@/modules/main/components/barShare";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { ref } from "vue";
import PageTitle from "@/modules/main/components/page-title";

const { useGetters, useActions } = createNamespacedHelpers("home");
const namespacedPartner = createNamespacedHelpers("partner");

const partnerStore = createNamespacedHelpers("partner");

export default {
  components: { BarShare, VoucherIcon, PageTitle },
  setup() {
    const in_request = ref(true),
      { voucher } = useGetters({
        voucher: "getVoucher",
      }),
      { link_store } = partnerStore.useGetters({
        link_store: "getStoreLink",
      }),
      { fetchVoucher } = useActions(["fetchVoucher"]),
      { partnerVoucherHelp } = namespacedPartner.useGetters({
        partnerVoucherHelp: "getPartnerVoucherHelp",
      });

    function getLink(link){
      if(typeof link === "string"){
        return link
      }
      else {
        return link.content
      }
    }


    fetchVoucher().finally(() => (in_request.value = false));

    return {
      in_request,
      link_store,
      voucher,
      PageTitle,
      partnerVoucherHelp,
      getLink,
    };
  },
};
</script>
<style scoped>
.card-voucher .title {
  text-transform: uppercase;
  font-size: 15px;
}
</style>