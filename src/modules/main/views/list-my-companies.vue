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
          ? '500px'
          : '250px'
      "
      :offset="[5, 10]"
    >
      <div
        class="q-pa-md row q-col-gutter-sm bg-grey-2"
        v-if="filterCompanies(getCompaniesRegisteredList).length > 0"
      >
        <template
          v-for="(el, i) in filterCompanies(getCompaniesRegisteredList)"
          :key="i"
        >
          <div
            class="col-12"
            :class="{
              'col-md-6':
                filterCompanies(getCompaniesRegisteredList).length > 1,
            }"
          >
            <card-my-companies :data="el" />
          </div>
        </template>
      </div>
      <div class="text-center bg-grey-4 q-pa-xl q-ma-md default-rounded" v-else>
        Você ainda não se cadastrou em nenhum programa.
      </div>
    </q-menu>
  </q-btn>
</template>

<script>
import cardMyCompanies from "./card-my-companies.vue";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { defineComponent, onMounted } from "vue";

const homeNamespace = createNamespacedHelpers("home"),
  partnerNamespaced = createNamespacedHelpers("partner");

export default defineComponent({
  name: "list-my-companies",

  components: {
    cardMyCompanies,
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
