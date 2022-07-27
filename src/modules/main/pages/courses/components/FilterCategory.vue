<template>
  <q-select
      style="min-width: 200px"
      rounded
      dense
      outlined
      multiple
      v-model="model"
      :options="options"
      label="Categoria" />
</template>

<script>
import {ref} from "vue";

export default {
  setup () {
    return {
      model: ref(null),
      options: [
        'Google', 'Facebook', 'Twitter', 'Apple', 'Oracle'
      ]
    }
  }
}
</script>