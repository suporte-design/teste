<template>
  <q-dialog
    v-model="persistent"
    persistent
    transition-show="scale"
    transition-hide="scale"
  >
    <q-card style="width: 450px">
      <q-card-section>
        <q-form @submit="onSubmit" greedy>
          <div class="q-pa-md">
            <FormStepOne />
          </div>
          <hr class="q-mr-md q-ml-md q-mt-md" />
          <q-card-actions align="right">
            <q-btn flat icon="logout" label="Sair" v-close-popup />
            <q-btn type="submit" color="black" label="Próximo" />
          </q-card-actions>
        </q-form>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref } from "vue";
import FormStepOne from "./steps/FormStepOne.vue";

const persistent = ref(true);

const onSubmit = (e) => {
  alert("submit");
  console.log(e);
};
</script>

<style lang="scss">
.input-label {
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 2px;
  color: #111928;
  text-transform: uppercase;
}
</style>
