<template>
  <div class="q-pa-md q-gutter-sm">
    <q-dialog v-model="seamless" seamless position="bottom">
      <q-card
        :style="$q.platform.is.mobile ? '' : 'width: 700px; max-width: 80vw;'"
      >
        <q-bar class="bg-blue-11 text-white">
          <q-space />
          <q-btn dense flat icon="close" v-close-popup>
            <q-tooltip class="bg-white text-primary">{{
              $t("global.close")
            }}</q-tooltip>
          </q-btn>
        </q-bar>
        <q-card-section class="show-up-content">
          <div class="q-pa-md">
            <q-video :ratio="16 / 9" :src="url" />
          </div>
        </q-card-section>
        <q-card-actions align="right">
          <q-btn
            flat
            :label="$t('global.close')"
            color="blue-11"
            v-close-popup
          />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </div>
</template>

<script>
import { ref, watch } from "vue";

export default {
  name: "ShowUpVideo",

  props: {
    url: {
      type: String,
      required: true,
    },
    clickedCount: {
      type: Number,
      required: true,
    },
  },

  setup(props) {
    const seamless = ref(false);

    watch(
      () => props.clickedCount,
      () => {
        seamless.value = true;
      }
    );

    return {
      seamless,
    };
  },
};
</script>
