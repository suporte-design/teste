<template>
  <q-dialog transition-show="slide-up" transition-hide="slide-down" persistent>
    <q-card class="form">
      <div class="q-pa-md">
        <q-card-section class="row items-center q-pb-lg">
          <div
            style="font-size:14pt"
            v-html="$t('missions.exit_mission')"
            class="text-uppercase text-grey-8 q-mt-sm"
          />
          <q-space />
          <q-btn icon="close" color="red" flat round dense v-close-popup />
        </q-card-section>

        <q-card-section class="q-pt-none text-justify">
          {{ $t("missions.exit_mission_confirm") }}
        </q-card-section>

        <q-card-actions align="right">
          <q-btn
            color="black"
            class="default-rounded q-pa-md"
            :label="$t('global.confirm')"
          />
          <q-btn
            flat
            v-close-popup
            color="primary"
            class="default-rounded q-pa-md"
            :label="$t('global.close')"
          />
        </q-card-actions>
      </div>
    </q-card>
  </q-dialog>
</template>

<script>
export default {
  name: "ExitMissionComponent",

  setup() {
    return {};
  },
};
</script>

<style lang="scss" scoped>
.form {
  width: 600px;
  max-width: 80vw;
}
.mobile {
  .form {
    min-width: 98vw;
  }
}
</style>
