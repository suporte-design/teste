<template>
  <div :class="{ mini: miniState }" class="absolute-top partner-store-content">
    <div class="bg-transparent column absolute-center items-center full-width">
      <q-img :src="partner.logo_foto" width="100%" />
      <div class="description q-mt-sm">
        <div class="text-weight-bold row justify-center text-center name">
          <span class="text-cs-light"
            >{{ partner.friendly_name }} - {{ partner.id }}</span
          >
          <div
            class="q-ml-sm instagram text-cs-featured text-center text-weight-light"
          >
            @{{ user.partner.slug }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";

const partnerNamespace = createNamespacedHelpers("partner");
const authNamespace = createNamespacedHelpers("auth");

export default {
  name: "partner-info",

  props: {
    miniState: {
      type: Boolean,
    },
  },
  setup() {
    const { partner } = partnerNamespace.useGetters({
        partner: "getPartner",
      }),
      { user } = authNamespace.useState({
        user: "user",
      });

    return {
      partner,
      user,
    };
  },
};
</script>

<style lang="scss" scoped>
.partner-store-content {
  height: 100px;
  overflow: hidden;
  .q-img.q-img--menu {
    max-width: 100px;
  }
  .bg-transparent.absolute-center {
    display: flex;
    padding: 5px;
  }
  .bg-transparent.absolute-bottom {
    padding: 0;
  }
  .description {
    align-self: center;
    margin-left: 5px;
    max-width: 100%;
    font-size: 12px;
  }
  .name {
    width: 100%;
  }
  &.mini .description {
    display: none;
  }
}
</style>
