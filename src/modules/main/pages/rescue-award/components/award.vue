<template>
  <div class="award-item q-mb-lg row no-wrap qs-animation-scale-up">
    <div class="column">
      <div class="column q-mt-sm">
        <span class="text-grey-8"> {{ $t("global.code") }}:</span>
        <p class="text-grey-8 q-ml-lg text-weight-medium">{{ award.code }}</p>
      </div>
      <div class="column q-mt-sm">
        <span class="text-grey-8"> {{ $t("global.description") }}:</span>
        <p class="text-grey-8 q-ml-lg text-weight-medium">
          {{ award.description }}
        </p>
      </div>
      <div class="column q-mt-sm">
        <span class="text-grey-8"> {{ $t("global.external_link") }}:</span>
        <p class="text-grey-8 q-ml-lg text-weight-medium">
          {{ award.external_link }}
        </p>
      </div>
      <div class="column q-mt-sm">
        <span class="text-grey-8"> {{ $t("global.points") }}:</span>
        <p class="text-grey-8 q-ml-lg text-weight-medium">{{ award.amount }}</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Award",

  props: {
    award: {
      type: Object,
      required: true,
    },
  },
};
</script>

<style lang="scss" scoped>
.award-item {
  background: #f8f8f8;
  padding: 10px;
  border-radius: 11px;
  .min-width-x {
    min-width: 50px;
  }
}
.mobile .award-item {
  .p-container {
    font-size: 10px;
  }
}
</style>
