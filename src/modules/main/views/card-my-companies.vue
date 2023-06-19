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
    <q-menu
      class="q-mt-lg full-width"
      :max-width="getCompaniesRegisteredList.length > 1 ? '500px' : '250px'"
      :offset="[5, 10]"
    >
      <div
        class="q-pa-md row q-col-gutter-sm"
        v-if="getCompaniesRegisteredList.length"
      >
        <template v-for="(el, i) in getCompaniesRegisteredList" :key="i">
          <div
            class="col-12"
            :class="{ 'col-md-4': getCompaniesRegisteredList.length > 1 }"
          >
            <q-card class="my-card" flat>
              <q-card-section class="text-center">
                <q-badge outline rounded color="green" class="q-pa-sm">
                  {{
                    el.partners[0].approved == 1
                      ? "Aprovado"
                      : el.partners[0].approved == null
                      ? "Em análise"
                      : "Reprovados"
                  }}
                </q-badge>
              </q-card-section>

              <q-card-section class="text-center q-pt-none">
                <img :src="el.logo_foto_link" style="width: 120px;" />
              </q-card-section>

              <q-card-actions class="q-pt-none">
                <q-btn
                  dense
                  color="black"
                  class="full-width"
                  @click="login(el.slug)"
                  :loading="in_request"
                  :label="$t($t('dashboard.flip.cards.access'))"
                />
              </q-card-actions>
            </q-card>
          </div>
        </template>
      </div>
      <div class="text-center bg-grey-4 q-pa-xl q-ma-md default-rounded" v-else>
        Não há programas cadastrados.
      </div>
    </q-menu>
  </q-btn>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { defineComponent, ref } from "vue";

const homeNamespace = createNamespacedHelpers("home"),
  authNamespace = createNamespacedHelpers("auth");

export default defineComponent({
  name: "card-my-companies",

  setup() {
    const in_request = ref(false);

    const { getCompaniesRegisteredList } = homeNamespace.useGetters([
        "getCompaniesRegisteredList",
      ]),
      { signInByDashboard } = authNamespace.useActions(["signInByDashboard"]);

    const login = (slug) => {
      in_request.value = true;
      signInByDashboard({ slug })
        .then(() => window.location.reload())
        .finally(() => (in_request.value = false));
    };
    return { getCompaniesRegisteredList, in_request, login };
  },
});
</script>

<style scoped>
.my-card {
  cursor: pointer;
  background-color: rgb(242, 242, 242);
}
</style>
