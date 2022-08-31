<template>
  <q-breadcrumbs class="flip-breadcrumbs q-mb-lg" active-color="black">
    <template v-slot:separator>
      <q-icon size="1.5em" name="chevron_right" />
    </template>
    <q-breadcrumbs-el
      :label="$t('menu.home')"
      icon="home"
      :to="{ name: 'dashboard' }"
    />
    <q-breadcrumbs-el
      v-if="$route.name !== 'dashboard'"
      :label="$t($route.meta.label)"
      :icon="$route.meta.icon"
    />
  </q-breadcrumbs>
</template>

<script>
export default {
  name: "breadcrumbs",
};
</script>

<style lang="scss" scoped>
.flip-breadcrumbs {
  font-weight: 500;
  color: #3e4956;
}
.mobile {
  .flip-breadcrumbs {
    font-size: 13px;
  }
}
</style>
