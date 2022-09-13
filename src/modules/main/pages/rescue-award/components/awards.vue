<template>
  <q-scroll-area class="awards-bar-scrollable">
    <div class="row q-mt-sm q-col-gutter-sm">
      <div
        class="col-6 awards-col"
        v-for="award in awards"
        :key="`product-${award.id}`"
      >
        <award :award="award" />
      </div>
    </div>
  </q-scroll-area>
</template>

<script>
import award from "./award";
export default {
  name: "Awards",

  components: {
    award,
  },

  props: {
    awards: {
      type: Array,
      required: true,
    },
  },
};
</script>

<style scoped lang="scss">
.awards-bar-scrollable {
  max-height: 350px;
  height: 300px;
  width: 100%;
  display: block;
  .awards-col {
    min-width: 300px;
  }
}
</style>
