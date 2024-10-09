<template>
  <div
    v-show="formatOptions(docTypes).length"
    class="q-mb-md text-center"
    v-html="'Será necessário o upload de alguns documentos.'"
  />
  <div v-show="formatOptions(docTypes).length">
    <q-card flat bordered class="q-pa-sm bg-grey-3 text-center">
      <div>Selecione um arquivo no formato permitido:</div>
      <b>.PDF, .PNG, .JPEG, .JPG</b>
      <div class="text-red" v-show="formatOptions(docTypes).length">
        <ul style="font-size: 9pt">
          <li
            v-for="(doc, i) in formatOptions(docTypes)"
            :key="i"
            v-html="doc.label + ';'"
          />
        </ul>
      </div>
    </q-card>

    <div class="q-mt-md">
      <q-btn
        color="black"
        label="Enviar Documentos"
        icon="cloud_upload"
        class="full-width"
        @click="() => (showModal = true)"
      />
    </div>
  </div>

  <div v-if="getUserDocuments.length">
    <div
      class="q-mb-md text-weight-bold"
      :class="{ 'q-mt-md': formatOptions(docTypes).length }"
    >
      Documentos enviados
    </div>
    <div v-for="(item, i) in getUserDocuments" :key="i">
      <q-card flat bordered class="q-pa-md" :class="{ 'bg-grey-2': isOdd(i) }">
        <div class="row items-center">
          <div class="q-ml-sm">
            {{ getDocName(item.slug_doc) }}
            <div>
              <q-icon name="download_for_offline" class="q-mr-xs" />
              <a
                style="text-decoration: none"
                :href="item.url"
                target="_blank"
                :download="item.original_file_name"
              >
                Baixar arquivo
              </a>
            </div>
          </div>
          <q-space />
          <q-icon name="today" class="q-mr-xs" />
          {{ formatFullDate(item.updated_at) }}
        </div>
      </q-card>
    </div>
  </div>

  <div
    v-show="!formatOptions(docTypes).length"
    class="q-mt-md bg-green-3 q-pa-sm text-center"
  >
    <q-icon name="check" size="22px" class="q-mr-sm" />
    <span>Todos os documentos foram enviados.</span>
  </div>

  <FormActions
    :isLastStep="isLastStep"
    @next-step="onNextStep"
    @go-to-previous-step="onGoToPreviousStep"
    :showNext="formatOptions(docTypes).length > 0 ? false : true"
    :showPrevious="stepIndex !== 0"
  />

  <UploadDocumentComponent
    v-model="showModal"
    :documents="getUserDocuments"
    :docsList="formatOptions(docTypes)"
    :numOfPartnerDocs="getUserDocuments.length"
    @uploaded="closeModal"
  />
</template>

<script setup>
import UploadDocumentComponent from "../../../children/UploadDocumentComponent.vue";
import { formatFullDate } from "@/shared/helpers/numbersManipulation";
import { useActions, useGetters } from "vuex-composition-helpers";
import { defineEmits, onMounted, ref, defineProps } from "vue";
import FormActions from "../FormActions.vue";

const emit = defineEmits(["getPayload", "goToPreviousStep"]);

defineProps({
  stepIndex: {
    type: Number,
    required: true,
  },
  isLastStep: {
    type: Boolean,
    required: true,
  },
});

const showModal = ref(false);

const { fetchUserDocs, fetchDocsTypes } = useActions({
  fetchUserDocs: "account/fetchUserDocs",
  fetchDocsTypes: "account/fetchDocsTypes",
});

const { getUserDocuments, docTypes } = useGetters({
  getUserDocuments: "account/getUserDocuments",
  docTypes: "account/getDocTypes",
});

const isOdd = (num) => num % 2;

const formatOptions = (options, field = "description") =>
  options
    .map((option) => ({
      value: option.id,
      label: option[field],
      slug: option.slug,
    }))
    .filter(
      (option) =>
        !getUserDocuments.value.some((doc) => doc.slug_doc === option.slug)
    );

const getDocName = (slug) => {
  const doc = docTypes.value.find((doc) => doc.slug === slug);
  return doc
    ? doc.description.length > 30
      ? doc.description.slice(0, 30) + "..."
      : doc.description
    : "";
};

const onGoToPreviousStep = () => emit("goToPreviousStep");

const onNextStep = () => emit("getPayload", {});

const closeModal = () => (showModal.value = false);

onMounted(() => {
  fetchUserDocs();
  fetchDocsTypes();
});
</script>
