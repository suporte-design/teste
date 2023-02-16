<template>
  <q-list padding class="fat">
    <template v-for="(route, key) in routes" :key="key">
      <menu-item
        :route="route"
        :miniState="miniState"
        v-if="!getDefaultRoutes(route)"
      />
      <menu-item
        :route="route"
        :miniState="miniState"
        v-else-if="route.name == 'courses' && getCoursesTotal > 0"
      />
      <menu-item
        :route="route"
        :miniState="miniState"
        v-else-if="route.name == 'store' && partner.id != 7112"
      />
      <menu-item
        :route="route"
        :miniState="miniState"
        v-else-if="route.name == 'my-points.how-get' && partner.id != 7112"
      />
      <menu-item
        :route="route"
        :miniState="miniState"
        v-else-if="route.name == 'missions' && getMenuParam"
      />
      <menu-item
        @click="showModalFunc()"
        :route="route"
        :miniState="miniState"
        v-else-if="route.name == 'forum' && showItem"
      />
      <menu-item
        @click="signOut()"
        :route="route"
        :miniState="miniState"
        v-else-if="route.name == 'exit'"
      />
    </template>
  </q-list>
  <contact-component
    v-model="showModal"
    @closeThisModal="showModalFunc()"
    :customerService="getCustomerService"
  />
</template>

<script>
import { useActions, useGetters } from "vuex-composition-helpers";
import ContactComponent from "./contact-component.vue";
import MenuItem from "./menu-item.vue";
import { useRouter } from "vue-router";
import { ref, onMounted } from "vue";
import { sortBy } from "lodash";
import { createNamespacedHelpers } from "vuex-composition-helpers";

const partnerNamespace = createNamespacedHelpers("partner");

export default {
  name: "menu-list",

  props: {
    miniState: {
      type: Boolean,
    },
  },

  components: { ContactComponent, MenuItem },

  setup() {
    const { partner } = partnerNamespace.useGetters({
      partner: "getPartner",
    });

    const routes = sortBy(
        useRouter()
          .getRoutes()
          .filter((r) => r.meta.visible),
        (r) => r.meta.sort,
        "asc"
      ),
      customRoutes = ref([
        "courses",
        "forum",
        "exit",
        "missions",
        "store",
        "my-points.how-get",
      ]),
      showModal = ref(false),
      showItem = ref(false),
      {
        signOutAction,
        fetchCustomerServiceAction,
        fetchAllCourses,
        fetchParametersByKeys,
      } = useActions({
        signOutAction: "auth/signOutAction",
        fetchCustomerServiceAction: "partner/fetchCustomerServiceAction",
        fetchAllCourses: "courses/fetchAllCourses",
        fetchParametersByKeys: "views/fetchParametersByKeys",
      }),
      { getCustomerService, getCoursesTotal, getMenuParam } = useGetters({
        getCustomerService: "partner/getCustomerService",
        getCoursesTotal: "courses/getCoursesTotal",
        getMenuParam: "views/getMenuParam",
      }),
      signOut = () => signOutAction().finally(() => location.reload()),
      getDefaultRoutes = (route) => customRoutes.value.includes(route.name);

    onMounted(() => {
      fetchAllCourses();
      fetchParametersByKeys({
        keys: ["mission_menu"],
      });
      fetchCustomerServiceAction().then(() => {
        if (Object.keys(getCustomerService.value).length)
          showItem.value = !showItem.value;
      });
    });

    return {
      partner,
      routes,
      showItem,
      showModal,
      getMenuParam,
      getCoursesTotal,
      getCustomerService,
      signOut,
      getDefaultRoutes,
      showModalFunc: () => {
        showModal.value = !showModal.value;
      },
    };
  },
};
</script>
