<template>
  <div v-if="in_request == false">
    <SendDocumentsComponent :stepIndex="stepIndex" :isLastStep="isLastStep" />

    <FormActions
      :isLastStep="isLastStep"
      @next-step="onNextStep"
      @go-to-previous-step="onGoToPreviousStep"
      :showNext="formatOptions(docTypes).length > 0 ? false : true"
      :showPrevious="stepIndex !== 0"
    />
  </div>
</template>

<script setup>
import SendDocumentsComponent from "../../../../../../../components/SendDocuments/SendDocumentsComponent.vue";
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

const in_request = ref(true);

const { fetchUserDocs, fetchDocsTypes, fetchUserAction } = useActions({
  fetchUserDocs: "account/fetchUserDocs",
  fetchDocsTypes: "account/fetchDocsTypes",
  fetchDeleteDoc: "account/fetchDeleteDoc",
  fetchUserAction: "auth/fetchUserAction",
});

const { getUserDocuments, docTypes } = useGetters({
  getUserDocuments: "account/getUserDocuments",
  docTypes: "account/getDocTypes",
});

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

const onGoToPreviousStep = () => emit("goToPreviousStep");

const onNextStep = () => fetchUserAction({});

onMounted(() => {
  Promise.all([fetchUserDocs(), fetchDocsTypes()]).finally(
    () => (in_request.value = false)
  );
});
</script>
