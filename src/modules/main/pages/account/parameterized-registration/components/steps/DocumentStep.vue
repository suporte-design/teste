<template>
  <div v-if="!in_request">
    <div v-show="formatOptions(docTypes).length">
      <q-card flat bordered>
        <div class="text-red" v-show="formatOptions(docTypes).length">
          <q-list class="rounded-borders">
            <template v-for="(doc, i) in formatOptions(docTypes)" :key="i">
              <q-expansion-item expand-separator :label="doc.label">
                <q-card>
                  <q-card-section>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Quidem, eius reprehenderit eos corrupti commodi magni
                    quaerat ex numquam, dolorum officiis modi facere maiores
                    architecto suscipit iste eveniet doloribus ullam aliquid.
                  </q-card-section>
                </q-card>
              </q-expansion-item>
              <q-separator />
            </template>
          </q-list>
        </div>
      </q-card>

      <div class="q-mt-md">
        <q-btn
          color="black"
          label="Enviar Documento"
          icon="cloud_upload"
          class="full-width"
          @click="() => (showModal = true)"
        />
        <div
          style="font-size: 9pt"
          class="text-grey q-mt-sm"
          v-html="$t('signup.parameterized_registration.available_docs')"
        />
      </div>
    </div>

    <div v-if="getUserDocuments.length">
      <div
        class="q-mb-md text-weight-bold"
        :class="{ 'q-mt-md': formatOptions(docTypes).length }"
        v-html="$t('signup.parameterized_registration.uploads')"
      />
      <div v-for="(item, i) in getUserDocuments" :key="i">
        <q-card
          flat
          bordered
          class="q-pa-md"
          :class="{ 'bg-grey-2': isOdd(i) }"
        >
          <div class="row items-center">
            <div class="q-ml-sm">
              {{ getDocName(item.slug_doc) }}
              <div>
                <q-icon name="download_for_offline" class="q-mr-xs" />
                <a
                  target="_blank"
                  :href="item.url"
                  style="text-decoration: none"
                  :download="item.original_file_name"
                  v-html="$t('signup.parameterized_registration.download_file')"
                />
              </div>
            </div>
            <q-space />

            <q-btn dense flat color="red" icon="delete" @click="alert = true" />
          </div>
        </q-card>
        <q-dialog v-model="alert">
          <q-card style="width: 450px" class="dialog-form">
            <q-card-section class="q-ma-sm bg-grey-4">
              <span
                v-html="$t('signup.parameterized_registration.delete_doc')"
              />
            </q-card-section>

            <q-card-actions align="right">
              <q-btn
                flat
                color="black"
                :label="$t('global.cancel')"
                v-close-popup
              />
              <q-btn
                color="black"
                :loading="in_request_delete"
                :label="$t('global.confirm')"
                @click="deleteDoc(item.id)"
              />
            </q-card-actions>
          </q-card>
        </q-dialog>
      </div>
    </div>

    <div
      v-show="!formatOptions(docTypes).length"
      class="q-mt-md bg-grey-3 q-pa-sm text-center"
    >
      <q-icon name="check" size="22px" class="q-mr-sm" />
      <span v-html="$t('signup.parameterized_registration.success_docs')" />
    </div>
  </div>

  <div v-else class="q-mt-md bg-grey-3 q-pa-sm text-center">
    <q-spinner color="black" size="2em" />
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
    :isParameterizedForm="true"
    :fetchOrUpdateUser="formatOptions(docTypes).length"
    @uploaded="closeModal"
  />
</template>

<script setup>
import UploadDocumentComponent from "../../../children/UploadDocumentComponent.vue";
import { useActions, useGetters } from "vuex-composition-helpers";
import { defineEmits, onMounted, ref, defineProps } from "vue";
import FormActions from "../FormActions.vue";

const emit = defineEmits(["goToPreviousStep"]);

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

const alert = ref(false);
const showModal = ref(false);
const in_request = ref(true);
const in_request_delete = ref(false);

const { fetchUserDocs, fetchDocsTypes, fetchDeleteDoc, fetchUserAction } =
  useActions({
    fetchUserDocs: "account/fetchUserDocs",
    fetchDocsTypes: "account/fetchDocsTypes",
    fetchDeleteDoc: "account/fetchDeleteDoc",
    fetchUserAction: "auth/fetchUserAction",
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

const deleteDoc = async (id) => {
  in_request_delete.value = true;
  await fetchDeleteDoc({ id }).then(() =>
    fetchUserDocs()
      .then(() => (alert.value = false))
      .finally(() => {
        in_request_delete.value = false;
      })
  );
};

const onGoToPreviousStep = () => emit("goToPreviousStep");

const onNextStep = () => fetchUserAction({});

const closeModal = () => (showModal.value = false);

onMounted(() => {
  Promise.all([fetchUserDocs(), fetchDocsTypes()]).finally(
    () => (in_request.value = false)
  );
});
</script>
