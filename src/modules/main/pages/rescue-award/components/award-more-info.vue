<template>
  <q-expansion-item expand-separator label="MAIS INFORMAÇÕES" class="label">
    <q-card>
      <q-card-section style="padding: -20px">
        <template v-for="(item, i) in moreinfo" :key="i">
          <p v-if="item.chave.length > 0" class="text-justify text-dark">
            {{ item.chave }}
          </p>
          <p v-if="item.valor.length > 0" class="text-justify text-dark">
            {{ item.valor }}
          </p>
        </template>
      </q-card-section>
    </q-card>
  </q-expansion-item>
</template>
<script>
export default {
  props: {
    moreinfo: {
      type: Array,
      required: true,
    },
  },
  setup() {
    return {};
  },
};
</script>
<style scoped>
.label {
  color: blue;
  font-size: 12pt;
  margin-left: -10px;
  margin: -50px;
  padding: 40px;
}
</style>