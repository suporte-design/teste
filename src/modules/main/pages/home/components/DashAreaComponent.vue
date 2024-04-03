<template>
  <div
    class="card-invite justify-between bg-white"
    :class="{
      'card-border': partner.slug == 'flipnet',
    }"
  >
    <div class="q-pa-md">
      <SideTitleComponent
        :title="title"
        :class="{ 'title-small': !titleBorder }"
        :tooltip="tooltipText"
        :floating="false"
      />
      <slot></slot>
    </div>
  </div>
</template>

<script>
import SideTitleComponent from "@/modules/main/components/SideTitleComponent";
import { createNamespacedHelpers } from "vuex-composition-helpers";

const partnerNamespace = createNamespacedHelpers("partner");

export default {
  name: "DashAreaComponent",

  components: { SideTitleComponent },

  props: {
    title: {
      type: String,
      required: true,
    },
    titleBorder: {
      type: Boolean,
      default: true,
    },
    tooltipText: {
      type: String,
      default: "",
    },
  },

  setup() {
    const { partner } = partnerNamespace.useGetters({
      partner: "getPartner",
    });

    return {
      partner,
    };
  },
};
</script>

<style scoped>
.card-border {
  border-top: 5px solid grey;
}
.card-invite .title-small {
  text-transform: uppercase;
  font-size: 15px;
}
</style>
