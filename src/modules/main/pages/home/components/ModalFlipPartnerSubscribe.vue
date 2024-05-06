<template>
  <q-dialog persistent>
    <q-card>
      <q-bar class="bg-black">
        <q-space />
        <q-btn dense flat color="white" icon="close" v-close-popup>
          <q-tooltip>{{ $t("global.close") }}</q-tooltip>
        </q-btn>
      </q-bar>
      <q-card-section>
        <div class="q-pr-md q-pl-md text-center">
          <img :src="data.logo_foto_link" />
        </div>
        <div class="terms-content scroll" v-if="data.biography">
          <quill-editor
            :value="{ ops: JSON.parse(data.biography) }"
            :disabled="state.disabled"
            :options="state.editorOption"
          />
        </div>
        <div
          v-else
          class="text-justify q-mt-md q-mb-md q-pa-md"
          v-html="$t('dashboard.flip.subscribe_msg', { name: data.nome })"
        />
      </q-card-section>
      <q-card-actions align="right" v-if="showActions">
        <q-btn flat color="black" v-close-popup :label="$t('global.cancel')" />
        <q-btn
          color="black"
          :loading="in_request"
          :label="$t('global.confirm')"
          @click="subscribePartner(data.slug)"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script>
import quillEditor from "@/modules/main/components/quillEditor";
import { useActions } from "vuex-composition-helpers";
import { notifySuccess } from "@/shared/helpers/notify";
import { defineComponent, reactive, ref } from "vue";

export default defineComponent({
  name: "ModalFlipPartnerSubscribe",

  components: {
    quillEditor,
  },

  props: {
    data: {
      type: Object,
      required: true,
    },
    showActions: {
      type: Boolean,
      default: true,
    },
  },

  emits: ["close"],

  setup(props, { emit }) {
    const in_request = ref(false);

    const {
      subscribe,
      fetchCompaniesList,
      handleDashboardServices,
      fetchCompaniesRegisteredList,
    } = useActions({
      subscribe: "home/fetchSubscribePartner",
      fetchCompaniesList: "home/fetchCompaniesList",
      handleDashboardServices: "home/handleDashboardServices",
      fetchCompaniesRegisteredList: "home/fetchCompaniesRegisteredList",
    });

    const subscribePartner = (slug_parent) => {
      in_request.value = true;
      subscribe({ slug_parent, utm_source: "flipnet" }).then(() => {
        notifySuccess("Inscrição realizada com sucesso!");
        emit("close");
        in_request.value = false;

        Promise.all([
          fetchCompaniesRegisteredList(),
          fetchCompaniesList(),
          handleDashboardServices(),
        ]);
      });
    };

    const state = reactive({
      editorOption: {
        readOnly: true,
        theme: "snow",
        modules: {
          toolbar: false,
        },
      },
      disabled: true,
    });

    return { state, in_request, subscribePartner };
  },
});
</script>
<style lang="scss" scoped>
.terms-content {
  max-height: 90vh;
  max-width: 900px;
}
</style>
