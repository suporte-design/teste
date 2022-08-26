<template>
  <q-list padding class="fat">
    <template v-for="(route, key) in routes" v-bind:key="key">
      <q-item
        clickable
        v-ripple
        v-if="route.meta.isRouteExit != true"
        :to="{ name: route.name }"
        active-class="menu-item-active"
      >
        <q-tooltip
          class="bg--admin desktop-only"
          v-if="miniState"
          anchor="center right"
          :offset="miniState ? [5, 10] : null"
          self="center left"
        >
          <span class="font-size-10 text-white">{{
            $t(route.meta.label)
          }}</span>
        </q-tooltip>
        <q-item-section avatar>
          <div v-if="!route.meta.isNew">
            <q-btn dense round flat :icon="route.meta.icon" />
          </div>
          <div v-if="route.meta.isNew">
            <q-btn dense round flat :icon="route.meta.icon">
              <q-badge floating color="blue" rounded />
            </q-btn>
          </div>
        </q-item-section>
        <q-item-section>
          {{ $t(route.meta.label) }}
        </q-item-section>
      </q-item>
      <q-item
        clickable
        v-ripple
        v-else
        @click="signOut()"
        active-class="menu-item-active"
      >
        <q-tooltip
          class="bg--admin desktop-only"
          v-if="miniState"
          anchor="center right"
          :offset="miniState ? [5, 10] : null"
          self="center left"
        >
          <span class="font-size-10 text-white">{{
            $t(route.meta.label)
          }}</span>
        </q-tooltip>
        <q-item-section avatar>
          <div v-if="!route.meta.isNew">
            <q-btn dense round flat :icon="route.meta.icon" />
          </div>
          <div v-if="route.meta.isNew">
            <q-btn dense round flat :icon="route.meta.icon">
              <q-badge floating color="blue" rounded />
            </q-btn>
          </div>
        </q-item-section>
        <q-item-section>
          {{ $t(route.meta.label) }}
        </q-item-section>
      </q-item>
    </template>
    <q-item
      v-if="showItem"
      clickable
      v-ripple
      @click="showModalFunc()"
      active-class="menu-item-active"
    >
      <q-tooltip
        class="bg--admin desktop-only"
        v-if="miniState"
        anchor="center right"
        :offset="miniState ? [5, 10] : null"
        self="center left"
      >
        <span class="font-size-10 text-white">Atendimento</span>
      </q-tooltip>
      <q-item-section avatar>
        <div>
          <q-btn dense round flat icon="forum"> </q-btn>
        </div>
      </q-item-section>
      <q-item-section> Atendimento</q-item-section>
    </q-item>
  </q-list>
  <contact-component
    v-model="showModal"
    @closeThisModal="showModalFunc()"
    :customerService="getCustomerService"
  />
</template>
<script>
import { useActions, useGetters } from "vuex-composition-helpers";
import { useRouter } from "vue-router";
import { sortBy } from "lodash";
import { ref } from "vue";
import ContactComponent from "./contact-component.vue";
export default {
  props: {
    miniState: {
      type: Boolean,
    },
  },
  components: { ContactComponent },
  setup() {
    const showModal = ref(false);
    const showItem = ref(false);
    const { fetchCustomerServiceAction } = useActions({
      fetchCustomerServiceAction: "partner/fetchCustomerServiceAction",
    });
    const { getCustomerService } = useGetters({
      getCustomerService: "partner/getCustomerService",
    });

    fetchCustomerServiceAction().then(() => {
      if (Object.keys(getCustomerService.value).length) {
        showItem.value = !showItem.value;
      }
    });

    const routes = sortBy(
        useRouter()
          .getRoutes()
          .filter((r) => r.meta.visible),
        (r) => r.meta.sort,
        "asc"
      ),
      { signOutAction } = useActions({
        signOutAction: "auth/signOutAction",
      }),
      signOut = () => {
        signOutAction().finally(() => location.reload());
      };

    return {
      showItem,
      signOut,
      routes: routes,
      showModal,
      getCustomerService,
      showModalFunc: () => {
        showModal.value = !showModal.value;
      },
    };
  },
};
</script>
<style>
.font-size-10 {
  font-size: 11px;
}
.q-drawer .q-item.menu-item-active:before {
  content: "";
  height: 24px;
  width: 3px;
  position: absolute;
  left: 0;
  top: 13px;
  border-radius: 4px;
}
.q-drawer .q-item__section--avatar {
  min-width: 40px;
}
.q-drawer .q-item .q-icon {
  font-size: 20px;
}
.q-drawer .q-item .q-item__label,
.q-drawer .q-item .q-item__section {
  font-size: 13px;
}
</style>
