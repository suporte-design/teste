<template>
  <q-dialog
    v-model="persistent"
    persistent
    transition-show="scale"
    transition-hide="scale"
  >
    <q-card style="width: 500px">
      <q-card-section> Click/Tap on the backdrop. </q-card-section>
      <hr class="q-mr-md q-ml-md" />
      <q-card-actions align="right">
        <q-btn flat icon="logout" label="Sair" v-close-popup />
        <q-btn color="black" label="Próximo" v-close-popup />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script>
import { ref } from "vue";

export default {
  setup() {
    return {
      persistent: ref(true),
    };
  },
};
</script>
