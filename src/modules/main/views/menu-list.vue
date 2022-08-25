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
  </q-list>
</template>
<script>
import { useActions } from "vuex-composition-helpers";
import { useRouter } from "vue-router";
import { sortBy } from "lodash";
export default {
  props: {
    miniState: {
      type: Boolean,
    },
  },
  setup() {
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
      signOut,
      routes: routes,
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
