<template>
  <div class="row">
    <div
      class="
        bg-white
        q-mt-sm q-mb-sm
        width-fit-content-flex
        default-rounded
        q-pa-sm
      "
    >
      <p class="q-ma-none q-pa-sm text-subtitle1">
        {{ $t("my_points.how_get.header") }}
      </p>
    </div>
    <div class="row items-stretch">
      <q-btn
        class="q-ma-sm default-rounded text-weight-regular"
        unelevated
        color="dark"
        :to="{ name: 'my-points.award' }"
        :label="$t('my_points.how_to_rescue')"
      />
      <q-btn
        class="q-ma-sm default-rounded text-weight-regular"
        unelevated
        color="dark"
        :to="{ name: 'my-points' }"
        :label="$t('my_points.title')"
      />
    </div>
  </div>
</template>
<script>
export default {};
</script>