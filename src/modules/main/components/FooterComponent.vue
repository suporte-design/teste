<template>
  <div class="q-ml-lg footer q-mr-lg">
    <q-item>
      <q-item-section>
        <q-item-label
          class="text-grey-8"
          v-html="$t('global.footer.version', { value: '2.0.1' })"
        >
        </q-item-label>
      </q-item-section>

      <q-item-section side class="item">
        {{ $t("global.footer.powered_by") }}
      </q-item-section>
      <q-item-section side>
        <q-avatar rounded size="60px">
          <img src="/flip/flip-icon.png" />
        </q-avatar>
      </q-item-section>
    </q-item>
  </div>
</template>

<script>
export default {
  name: "FooterComponent",
};
</script>

<style scoped>
.footer {
  margin-top: 150px;
}
</style>
