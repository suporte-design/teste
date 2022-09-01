<template>
  <q-btn
    @click="showDialog()"
    outline
    color="white"
    class="q-mb-lg bg-red full-width default-rounded"
    label="Upload NF"
  />
  <q-dialog v-model="dialog" persistent>
    <q-card style="width: 700px; max-width: 80vw">
      <q-card-section class="row items-center q-pb-none">
        <div class="text-h6 text-uppercase text-grey-8">Upload NF</div>
        <q-space />
        <q-btn icon="close" flat round dense v-close-popup />
      </q-card-section>

      <q-linear-progress
        v-if="onUploading"
        :indeterminate="onUploading"
        style="font-size: 20pt"
        color="blue"
      />
      <div class="q-ma-md">
        <q-input
          type="textarea"
          filled
          v-model="observation"
          label="Observação"
          class="q-mb-lg"
          lazy-rules
        />
        <q-uploader
          clearable
          max-file-size="716800"
          class="width-100"
          @uploading="onUploading = true"
          @finish="onUploadingSuccess()"
          accept=".pdf, pdf/*"
          :form-fields="[
            { name: 'observation', value: observation },
            { name: 'mark_doc_rec', value: false },
          ]"
          field-name="file"
          :headers="[{ name: 'Authorization', value: `Bearer ${token}` }]"
          label="Arraste e solte o arquivo, ou clique em adicionar"
          :url="uploadUrl"
          multiple
        />
      </div>
    </q-card>
  </q-dialog>
</template>
<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { useI18n } from "vue-i18n";
import { Notify } from "quasar";
import { ref } from "vue";

export default {
  name: "UploadDoc",
  props: {
    closureId: {
      type: String,
      required: true,
    },
  },
  setup(props) {
    const { t } = useI18n();
    const uploadUrl = `https://homapi.flip.net.br/flip-cc/api/v3/closure/${props.closureId}/doc/upload`,
      commissionNamespace = createNamespacedHelpers("commission"),
      authNamespace = createNamespacedHelpers("auth"),
      { setClosedDocUploaded } = commissionNamespace.useActions([
        "setClosedDocUploaded",
      ]);

    const dialog = ref(false),
      onUploading = ref(false),
      observation = ref(""),
      { token } = authNamespace.useState(["token"]);

    const showDialog = () => {
        dialog.value = !dialog.value;
      },
      onUploadingSuccess = () => {
        setClosedDocUploaded().then(() => {
          Notify.create({
            message: t("notify.success"),
            type: "positive",
            color: "light-blue-8",
            position: "top-right",
          });
          onUploading.value = !onUploading.value;
          dialog.value = !dialog.value;
        });
      };

    return {
      token,
      dialog,
      uploadUrl,
      observation,
      onUploading,
      showDialog,
      onUploadingSuccess,
    };
  },
};
</script>

<style>
.q-uploader__header {
  background-color: #222222;
}
</style>
