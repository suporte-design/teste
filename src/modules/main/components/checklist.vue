<template>
  <div class="row checklist justify-between">
    <div class="q-gutter-sm row items-center no-ripple-checkbox">
      <q-checkbox color="indigo-2" keep-color size="sm" v-model="value" />
      <q-item-label class="text-ds-grey text-weight-light">
        In the second row in the example below, the property
      </q-item-label>
    </div>
    <div class="q-pa-sm">
      <q-icon class="cursor-pointer" size="1.5em" color="red" name="fab fa-youtube" />
      <q-icon class="cursor-pointer q-ml-sm" size="1.5em" color="indigo-4" name="fas fa-question-circle">
        <q-tooltip class="bg-indigo-4" :offset="[10, 10]">
          Here I am!
        </q-tooltip>
      </q-icon>
    </div>
  </div>
</template>
<script>
import {ref} from "vue";

export default {
  setup(){
    const value = ref(true)

    return {
      value
    }
  }
}
</script>

<style scoped lang="scss">
</style>