<template>
  <q-item
    clickable
    v-ripple
    :to="{ name: route.name }"
    active-class="menu-item-active"
  >
    <q-tooltip
      class="desktop-only"
      v-if="miniState"
      anchor="center right"
      :offset="miniState ? [5, 10] : null"
      self="center left"
    >
      <span class="font-size-10 text-white">{{ $t(route.meta.label) }}</span>
    </q-tooltip>
    <q-item-section avatar>
      <div v-if="route.meta.isNew">
        <q-btn dense round flat :icon="route.meta.icon">
          <q-badge floating color="blue" rounded />
        </q-btn>
      </div>
      <div v-else>
        <q-btn dense round flat :icon="route.meta.icon" />
      </div>
    </q-item-section>
    <q-item-section>
      {{ $t(route.meta.label) }}
    </q-item-section>
  </q-item>
</template>

<script>
export default {
  name: "menu-item",

  props: {
    miniState: {
      type: Boolean,
    },
    route: {
      type: Object,
    },
  },

  setup() {
    return {};
  },
};
</script>

<style scoped lang="scss">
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
