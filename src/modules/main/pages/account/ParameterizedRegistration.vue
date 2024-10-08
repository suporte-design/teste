<template>
  <q-skeleton height="250px" />
  <div class="row q-col-gutter-lg q-mt-md">
    <div class="col-12 col-md-3" v-for="i in 4" :key="i">
      <q-skeleton height="550px" />
    </div>
    <div class="col-12 col-md-4" v-for="i in 3" :key="i">
      <q-skeleton height="550px" />
    </div>
  </div>
  <FormModal />
</template>

<script setup>
import FormModal from "./parameterized-registration/components/FormModal.vue";
</script>
 