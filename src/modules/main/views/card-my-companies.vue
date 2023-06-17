<template>
  <q-btn round dense flat :ripple="false">
    <div
      v-if="!$q.platform.is.mobile"
      class="text-weight-medium text-capitalize q-ml-sm"
    >
      <q-icon name="dashboard_customize" class="q-mr-sm" />
      {{ $t("Meus programas") }}
      <q-icon name="expand_more" />
    </div>
    <q-menu class="q-mt-lg full-width" max-width="500px" :offset="[5, 10]">
      <div class="q-pa-md row q-col-gutter-sm">
        <template
          v-for="(el, i) in [
            ...getCompaniesRegisteredList,
            ...getCompaniesRegisteredList,
          ]"
          :key="i"
        >
          <div class="col-12 col-md-6">
            <q-card class="my-card" flat>
              <q-card-section class="text-center">
                <q-badge outline rounded color="green" class="q-pa-sm">
                  {{ el.partners[0].approved ? "Aprovado" : "Em análise" }}
                </q-badge>
              </q-card-section>
              <q-card-section class="text-center">
                <img :src="el.logo_foto_link" style="width: 120px;" />
              </q-card-section>

              <q-card-actions>
                <q-btn
                  dense
                  color="black"
                  class="full-width"
                  :label="$t($t('dashboard.flip.cards.access'))"
                />
              </q-card-actions>
            </q-card>
          </div>
        </template>
      </div>
      <!--
      <q-list bordered class="rounded-borders" style="max-width: 600px">
        <template
          v-for="(el, i) in [
            ...getCompaniesRegisteredList,
            ...getCompaniesRegisteredList,
          ]"
          :key="i"
        >
          <q-item>
            <q-item-section avatar top>
              <img :src="el.logo_foto_link" style="width: 90px;" />
            </q-item-section>

            <q-item-section top class="col-2 gt-sm">
              <q-item-label class="q-mt-sm">
                <q-badge outline rounded color="green" class="q-pa-sm">
                  {{ el.partners[0].approved ? "Aprovado" : "Em análise" }}
                </q-badge></q-item-label
              >
            </q-item-section>

            <q-item-section top side>
              <div class="text-grey-8 q-gutter-xs">
                <q-btn
                  class="gt-xs"
                  size="12px"
                  flat
                  dense
                  round
                  icon="delete"
                />
              </div>
            </q-item-section>
          </q-item>

          <q-separator spaced />
        </template>
      </q-list>
      -->
    </q-menu>
  </q-btn>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { defineComponent } from "vue";

const homeNamespace = createNamespacedHelpers("home"),
  authNamespace = createNamespacedHelpers("auth");

export default defineComponent({
  name: "card-my-companies",

  setup() {
    const { getCompaniesRegisteredList } = homeNamespace.useGetters([
        "getCompaniesRegisteredList",
      ]),
      { signInByDashboard } = authNamespace.useActions(["signInByDashboard"]);

    const login = () => signInByDashboard();

    return { getCompaniesRegisteredList, login };
  },
});
</script>

<style scoped>
.my-card {
  cursor: pointer;
  background-color: rgb(246, 246, 246);
}
</style>
