<template>
  <q-card>
    <q-card-section>
      <div v-html="doc.instructions" class="text-justify" />
      <div class="text-center q-mt-md">
        <img :src="doc.image" :alt="doc.label" style="width: 220px" />
      </div>
    </q-card-section>
    <q-card-actions align="center">
      <q-btn
        class="q-mt-md upload-btn"
        color="black"
        icon="file_upload"
        :label="$t('global.upload_doc')"
        @click="selectFile"
        :loading="in_request"
      />
      <input
        ref="fileInput"
        type="file"
        class="hidden"
        :accept="mimes"
        @change="onFileSelected"
      />
    </q-card-actions>
    <div
      v-if="validationMessage"
      class="q-pa-md bg-yellow-5 text-red text-center"
    >
      {{ validationMessage }}
    </div>
  </q-card>
</template>

<script setup>
import { notifySuccess } from "@/shared/helpers/notify";
import { fetchUploadFileToS3 } from "@/shared/helpers/s3Helpers";
import { ref, defineProps } from "vue";
import { useI18n } from "vue-i18n";
import { useActions, useGetters } from "vuex-composition-helpers";
import { validExtensions, convertMaxValidationToMB } from "../setup";

// Propriedades do componente
const props = defineProps({
  doc: {
    type: Object,
    required: true,
  },
  isParameterizedForm: {
    type: Boolean,
    default: false,
  },
});

const { t } = useI18n();
const in_request = ref(false);
const fileInput = ref(null);
const file = ref(null);
const validationMessage = ref("");

const maxSizeMB = ref(
  convertMaxValidationToMB(JSON.parse(props.doc.validation).validation)
);
const mimes = ref(validExtensions(props.doc.validation));

const { userId, getTemporaryUploadLinks } = useGetters({
    userId: "auth/userPartnerId",
    getTemporaryUploadLinks: "missions/getTemporaryUploadLinks",
  }),
  {
    fetchUploadDoc,
    fetchUserAction,
    fetchTemporaryUploadLinks,
    updateUserPartnerAction,
  } = useActions({
    fetchUploadDoc: "account/fetchUploadDoc",
    fetchUserAction: "auth/fetchUserAction",
    fetchTemporaryUploadLinks: "missions/fetchTemporaryUploadLinks",
    updateUserPartnerAction: "account/updateUserPartnerAction",
  });

// Função para abrir o seletor de arquivos
const selectFile = () => {
  fileInput.value.click();
};

// Função para validação de tamanho do arquivo
const validateFileSize = (file) => {
  const maxSizeBytes = maxSizeMB.value * 1024 * 1024;
  return file.size <= maxSizeBytes;
};

// Função para capturar o arquivo selecionado e validar
const onFileSelected = (event) => {
  const selectedFile = event.target.files[0];

  // Verifica se o arquivo foi selecionado
  if (selectedFile) {
    // Validação do tamanho do arquivo
    if (!validateFileSize(selectedFile)) {
      validationMessage.value = `O arquivo excede o tamanho máximo de ${maxSizeMB.value}MB.`;
      return;
    }

    // Limpa a mensagem de validação e emite o arquivo selecionado
    validationMessage.value = "";
    file.value = selectedFile;
    submit();
  }
};

const submit = () => {
  if (!file.value) return;

  const payload = {
    valid: 0,
    observation: "",
    partner_id: userId.value,
    slug_doc: props.doc.slug,
  };

  in_request.value = true;
  const fileAttributes = getFileAttributes(file.value);

  fetchTemporaryUploadLinks(fileAttributes)
    .then(() => {
      fetchUploadFileToS3(
        getTemporaryUploadLinks.value.url_pre_signed,
        file.value,
        fileAttributes
      ).then(() => {
        payload.doc_url = getTemporaryUploadLinks.value.url;
        fetchUploadDoc(payload)
          .then(async () => {
            notifySuccess(t("account.my_docs.success"));
            await fetchOrUpdateAndFetchUser();
            clearData();
          })
          .finally(() => (in_request.value = false));
      });
    })
    .catch((error) => console.log(error));
};

const fetchOrUpdateAndFetchUser = async () => {
  if (props.fetchOrUpdateUser && props.isParameterizedForm) {
    await updateUserPartnerAction({});
  } else {
    await fetchUserAction();
  }
};

const clearData = () => {
  const currentStep = localStorage.getItem("hasPendDoc");
  if (currentStep == 2) window.location.reload(); // if has_pending_docs is 2, go to analyzing page
  file.value = null;
  mimes.value = "";
  validationMessage.value = "";
};

const defineFileType = (file) => {
  return file.type.split("/")[0];
};

const getFileAttributes = (file) => {
  const file_size = file.size,
    extension = file.name.split(".").pop(),
    file_type = defineFileType(file);

  return {
    file_type,
    file_size,
    extension,
    module: "partner_doc",
  };
};
</script>

<style scoped>
.upload-btn {
  width: 150px;
}

.hidden {
  display: none;
}

.bg-yellow-5 {
  background-color: #fff176;
}

.text-red {
  color: red;
}
</style>
