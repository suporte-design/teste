<template>
  <div v-if="$q.platform.is.desktop" class="row wrap-reverse">
    <profile-info :class="{ 'q-mr-lg': $q.platform.is.desktop }" />

    <div class="column no-wrap width-fit-content-flex">
      <router-view></router-view>
    </div>
  </div>
  <div v-else class="q-mt-xs column full-height  justify-between">
    <div class="q-mb-lg">
      <q-btn
        @click="open"
        :label="$t('account.more_info')"
        class="full-width"
        color="grey-4"
        text-color="dark"
        unelevated
        icon="expand_more"
      />
    </div>
    <q-scroll-area
      :thumb-style="thumbStyle"
      :bar-style="barStyle"
      class="full-width"
      style="height: 68vh"
    >
      <div class="column no-wrap width-fit-content-flex">
        <router-view></router-view>
      </div>
    </q-scroll-area>

    <q-dialog v-model="dialog" position="bottom">
      <profile-info
        style="max-height: 70vh"
        :class="{ 'q-mr-lg': $q.platform.is.desktop }"
      />
    </q-dialog>
  </div>
</template>

<script>
import ProfileInfo from "@/modules/main/pages/account/components/profile-info";
import { ref } from "vue";

export default {
  name: "Edit",

  components: { ProfileInfo },

  setup() {
    const dialog = ref(false);

    return {
      dialog,

      open() {
        dialog.value = true;
      },

      thumbStyle: {
        right: "0",
        borderRadius: "0",
        backgroundColor: "#027be3",
        width: "0",
        opacity: 0.75,
      },

      barStyle: {
        right: "0",
        borderRadius: "0",
        backgroundColor: "#027be3",
        width: "0",
        opacity: 0.2,
      },
    };
  },
};
</script>

<style lang="scss" scoped>
.mobile {
  .form-inputs-content {
    height: 100%;
    max-height: 46vh;
    overflow-y: auto;
    overflow-x: hidden;
  }
}
</style>
