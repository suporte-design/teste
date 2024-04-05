<template>
  <q-btn round dense flat :ripple="false">
    <div class="text-weight-medium text-capitalize q-ml-sm q-mr-sm">
      <q-icon name="dashboard_customize" class="q-mr-sm" />
      <template v-if="$q.screen.width > 900">
        {{ $t("Meus programas") }}
        <q-icon name="expand_more" class="q-ml-sm" />
      </template>
    </div>
    <q-menu
      class="q-mt-lg full-width"
      :max-width="
        filterCompanies(getCompaniesRegisteredList).length > 1
          ? '300px'
          : '250px'
      "
      :offset="[5, 10]"
    >
      <q-list
        bordered
        padding
        v-if="filterCompanies(getCompaniesRegisteredList).length > 0"
      >
        <template
          v-for="(el, i) in filterCompanies(getCompaniesRegisteredList)"
          :key="i"
        >
          <q-separator spaced v-if="i" />
          <q-item>
            <q-item-section>
              <q-img :src="el.logo_foto_link" />
              <div class="full-width text-center q-mt-sm">
                <q-badge
                  rounded
                  :color="el.partners[0].approved == 1 ? 'green-4' : 'blue-4'"
                  class="q-pa-sm"
                >
                  <q-icon
                    class="q-mr-sm"
                    :name="el.partners[0].approved == 1 ? 'done' : 'pending'"
                  />
                  {{ el.partners[0].approved == 1 ? "Aprovado" : "Em análise" }}
                </q-badge>
              </div>
            </q-item-section>
            <q-item-section class="q-pl-md">
              <q-btn
                dense
                color="black"
                class="full-width"
                @click="login(el.slug)"
                :loading="in_request"
                :disabled="el.partners[0].approved != 1"
                :label="$t($t('dashboard.flip.cards.access'))"
              />
            </q-item-section>
          </q-item>
        </template>
      </q-list>
      <div class="text-center bg-grey-4 q-pa-xl q-ma-md default-rounded" v-else>
        Você ainda não se cadastrou em nenhum programa.
      </div>
    </q-menu>
  </q-btn>
</template>

<script>
//import cardMyCompanies from "./card-my-companies.vue";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { defineComponent, onMounted } from "vue";

const homeNamespace = createNamespacedHelpers("home"),
  partnerNamespaced = createNamespacedHelpers("partner");

export default defineComponent({
  name: "list-my-companies",

  components: {
    //  cardMyCompanies,
  },

  setup() {
    const { getCompaniesRegisteredList } = homeNamespace.useGetters([
        "getCompaniesRegisteredList",
      ]),
      {
        fetchCompaniesRegisteredList,
        setInRequestDash,
      } = homeNamespace.useActions([
        "fetchCompaniesRegisteredList",
        "setInRequestDash",
      ]),
      { partner } = partnerNamespaced.useGetters({ partner: "getPartner" });

    const filterCompanies = (companies) =>
      companies.filter((company) => company.slug != partner.value.slug);

    onMounted(() =>
      fetchCompaniesRegisteredList().finally(() =>
        setInRequestDash({
          companies: false,
        })
      )
    );

    return { getCompaniesRegisteredList, partner, filterCompanies };
  },
});
</script>
