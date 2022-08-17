<!--suppress CssUnusedSymbol -->
<template>
  <div
    class="q-mt-lg relative-position overflow-hidden wrap bg-white default-rounded default-shadow row"
  >
    <div class="safe-skeleton" v-if="in_request">
      <q-skeleton width="100%" height="100%" />
    </div>
    <div class="column items-center margin-0-auto q-pt-lg min-width-x">
      <avatar class="avatar-border q-mb-sm bg-white" size="100px" />
      <upload-photo />
    </div>
    <div
      class="q-ml-lg q-mb-lg q-pt-lg q-pr-lg width-fit-content-flex min-width-x"
    >
      <q-toggle
        class="q-mb-lg"
        :model-value="toggle"
        v-model="toggle"
        @update:model-value="save"
      >
        <template v-slot:default>
          <q-item-label header class="text-weight-medium">
            {{ $t("me_store.authorize_social_networks") }}
          </q-item-label>
        </template>
      </q-toggle>
      <q-list v-if="toggle">
        <q-item-label header class="text-weight-medium">
          {{ $t("me_store.maybe_u_want_to_change_your_networks") }}
        </q-item-label>
        <q-item clickable :to="{ name: 'account.social-account' }">
          <q-item-section avatar>
            <q-icon color="indigo-9" name="share" />
          </q-item-section>
          <q-item-section>{{
            $t("me_store.change_social_networks")
          }}</q-item-section>
          <q-item-section side>
            <q-item-label caption>{{ $t("me_store.shared") }}</q-item-label>
          </q-item-section>
        </q-item>
        <q-separator :spaced="true" />
      </q-list>
      <q-input
        debounce="1000"
        maxlength="30"
        counter
        @clear="save"
        @change="save"
        v-model="title"
        :model-value="title"
        :label="$t('me_store.highlight_text')"
      >
        <template v-slot:prepend>
          <q-icon name="drive_file_rename_outline" />
        </template>
      </q-input>
      <q-input
        debounce="1000"
        maxlength="255"
        counter
        type="textarea"
        input-class="line-height"
        @clear="save"
        @change="save"
        v-model="description"
        :model-value="description"
        :label="$t('me_store.highlight_description')"
      >
        <template v-slot:prepend>
          <q-icon name="description" />
        </template>
      </q-input>
    </div>
  </div>
</template>
<script>
import { ref, watch } from "vue";
import Avatar from "@/modules/main/components/avatar";
import UploadPhoto from "@/modules/main/pages/account/components/uploadPhoto";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { notifyInfo } from "@/shared/helpers/notify";
const { useGetters, useActions } = createNamespacedHelpers("me_store");

export default {
  components: { UploadPhoto, Avatar },
  setup() {
    const toggle = ref(false),
      title = ref(null),
      description = ref(null),
      { in_request, ecomm } = useGetters({
        ecomm: "getEcomm",
        in_request: "isInRequest",
      }),
      { storeEcomm } = useActions(["storeEcomm"]);

    function setValues() {
      if (Object.entries(ecomm.value).length === 0) return;

      const {
        highlight_text,
        highlight_description,
        show_networks,
      } = ecomm.value;

      title.value = highlight_text;
      description.value = highlight_description;
      toggle.value = !!show_networks;
    }

    watch(in_request, () => {
      if (in_request.value === false) {
        setValues();
      }
    });

    function save() {
      storeEcomm({
        highlight_text: title.value,
        highlight_description: description.value,
        show_networks: toggle.value,
      }).catch(() => {
        notifyInfo("notify.unprocessed_error_on_save");
      });
    }

    setValues();

    return {
      title,
      description,
      in_request,
      ecomm,
      toggle,
      save,
    };
  },
};
</script>
<style scoped>
.safe-skeleton {
  position: absolute;
  width: 100%;
  height: 100%;
  z-index: 6;
  opacity: 0.9;
}
</style>
<style>
input.line-height {
  line-height: 2 !important;
  resize: none !important;
  max-height: 130px !important;
}
</style>
