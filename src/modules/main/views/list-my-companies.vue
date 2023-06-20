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
        class="q-pa-md row q-col-gutter-sm bg-grey-2"
        v-if="getCompaniesRegisteredList.length > 0"
      >
        <template v-for="(el, i) in getCompaniesRegisteredList" :key="i">
          <div
            class="col-12"
            :class="{ 'col-md-6': getCompaniesRegisteredList.length > 1 }"
          >
            <card-my-companies :data="el" />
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
import cardMyCompanies from "./card-my-companies.vue";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { defineComponent } from "vue";

const homeNamespace = createNamespacedHelpers("home");

export default defineComponent({
  name: "list-my-companies",

  components: {
    cardMyCompanies,
  },

  setup() {
    const { getCompaniesRegisteredList } = homeNamespace.useGetters([
      "getCompaniesRegisteredList",
    ]);

    return { getCompaniesRegisteredList };
  },
});
</script>

