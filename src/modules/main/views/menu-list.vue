<template>
  <q-list padding class="fat">
    <template v-for="(route, key) in routes" v-bind:key="key">
      <menu-item
        :route="route"
        :miniState="miniState"
        v-if="route.name == 'courses' && getCoursesTotal > 0"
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
      <menu-item
        :route="route"
        :miniState="miniState"
        v-if="
          route.name != 'courses' &&
            route.name != 'exit' &&
            route.name != 'forum'
        "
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
import ContactComponent from "./contact-component.vue";
import MenuItem from "./menu-item.vue";
import { useActions, useGetters } from "vuex-composition-helpers";
import { useRouter } from "vue-router";
import { ref, onMounted } from "vue";
import { sortBy } from "lodash";

export default {
  name: "menu-list",

  props: {
    miniState: {
      type: Boolean,
    },
  },

  components: { ContactComponent, MenuItem },

  setup() {
    const showModal = ref(false),
      showItem = ref(false),
      {
        signOutAction,
        fetchCustomerServiceAction,
        fetchAllCourses,
      } = useActions({
        signOutAction: "auth/signOutAction",
        fetchCustomerServiceAction: "partner/fetchCustomerServiceAction",
        fetchAllCourses: "courses/fetchAllCourses",
      }),
      { getCustomerService, getCoursesTotal } = useGetters({
        getCustomerService: "partner/getCustomerService",
        getCoursesTotal: "courses/getCoursesTotal",
      }),
      routes = sortBy(
        useRouter()
          .getRoutes()
          .filter((r) => r.meta.visible),
        (r) => r.meta.sort,
        "asc"
      ),
      signOut = () => {
        signOutAction().finally(() => location.reload());
      };

    onMounted(() => {
      fetchAllCourses();
      fetchCustomerServiceAction().then(() => {
        if (Object.keys(getCustomerService.value).length) {
          showItem.value = !showItem.value;
        }
      });
    });

    return {
      routes,
      showItem,
      showModal,
      getCoursesTotal,
      getCustomerService,
      signOut,
      showModalFunc: () => {
        showModal.value = !showModal.value;
      },
    };
  },
};
</script>
