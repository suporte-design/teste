<template>
  <q-separator spaced v-if="i" />
  <q-item>
    <q-item-section>
      <q-img :src="company.logo_foto_link" />
    </q-item-section>
    <q-item-section class="q-pl-md">
      <div class="full-width text-right q-mb-sm">
        <q-badge
          rounded
          :color="company.partners[0].approved == 1 ? 'green-4' : 'blue-4'"
          class="q-pa-sm"
        >
          <q-icon
            class="q-mr-sm"
            :name="company.partners[0].approved == 1 ? 'done' : 'pending'"
          />
          {{ company.partners[0].approved == 1 ? "Aprovado" : "Em análise" }}
        </q-badge>
      </div>
      <q-btn
        dense
        color="black"
        class="full-width"
        @click="login(company.slug)"
        :loading="in_request"
        :disabled="company.partners[0].approved != 1"
        :label="$t($t('dashboard.flip.cards.access'))"
      />
    </q-item-section>
  </q-item>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { defineComponent, ref } from "vue";
// import { useRouter } from "vue-router";

const authNamespace = createNamespacedHelpers("auth");
// viewsNamespace = createNamespacedHelpers("views");

export default defineComponent({
  name: "card-my-companies",

  props: {
    company: {
      type: Array,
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
  border: 1px solid rgb(84, 84, 84);
}
</style>
