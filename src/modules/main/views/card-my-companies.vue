<template>
  <q-card class="my-card">
    <q-card-section class="text-center">
      <q-badge
        outline
        rounded
        :color="
          data.partners[0].approved == 1
            ? 'green'
            : data.partners[0].approved == null
            ? 'blue'
            : 'red'
        "
        class="q-pa-sm"
      >
        {{
          data.partners[0].approved == 1
            ? "Aprovado"
            : data.partners[0].approved == null
            ? "Em análise"
            : "Reprovados"
        }}
      </q-badge>
    </q-card-section>

    <q-card-section class="text-center q-pt-none">
      <img :src="data.logo_foto_link" style="height: 60px;" />
    </q-card-section>

    <q-card-actions class="q-pt-none">
      <q-btn
        dense
        color="black"
        class="full-width"
        @click="login(data.slug)"
        :loading="in_request"
        :disabled="data.partners[0].approved != 1"
        :label="$t($t('dashboard.flip.cards.access'))"
      />
    </q-card-actions>
  </q-card>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { defineComponent, ref } from "vue";
import { setSwitchCompanies } from "../../../shared/helpers/switchCompaniesHelper";
// import { useRouter } from "vue-router";

const authNamespace = createNamespacedHelpers("auth");
// viewsNamespace = createNamespacedHelpers("views");

export default defineComponent({
  name: "card-my-companies",

  props: {
    data: {
      type: Object,
      required: true,
    },
  },

  setup() {
    const in_request = ref(false);

    const { signInByDashboard } = authNamespace.useActions([
      "signInByDashboard",
    ]);

    const login = (slug) => {
      in_request.value = true;
      setSwitchCompanies();
      signInByDashboard({
        slug,
        path: `/${slug}/redirect/dashboard`,
      });
    };

    return { in_request, login };
  },
});
</script>

<style scoped>
.my-card {
  cursor: pointer;
}
</style>
