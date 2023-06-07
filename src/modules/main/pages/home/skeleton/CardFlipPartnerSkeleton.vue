<template>
  <div class="row">
    <div
      class="col-12 col-md-3"
      v-for="(e, i) in $q.screen.width > 900 ? [1, 2, 3, 4] : [1]"
      :key="i"
    >
      <q-card flat class="default-rounded q-ma-lg q-mb-xl">
        <q-card-section class="text-center">
          <q-skeleton type="text" />
        </q-card-section>
        <div class="q-pr-md q-pl-md text-center">
          <q-skeleton height="200px" square />
          <q-item-label lines="3" class="text-justify">
            <q-skeleton type="text" />
            <q-skeleton type="text" />
            <q-skeleton type="text" />
          </q-item-label>
        </div>
        <q-card-section class="row">
          <q-space />
          <!--
          <q-btn dense flat icon="delete" color="red" />
          -->
          <q-btn dense flat color="black" icon="open_in_new" />
        </q-card-section>
      </q-card>
    </div>
  </div>
</template>

<script>
import { defineComponent } from "vue";

export default defineComponent({
  name: "CardFlipPartnerSkeleton",
});
</script>
