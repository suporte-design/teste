<template>
  <page-title class="q-mb-lg" :title="$t('account.documents')"></page-title>
  <q-intersection
    class="full-height default-shadow default-rounded bg-white full-height-intersection"
    transition="slide-down"
  >
    <div
      class="q-pa-lg bg-grey-3 q-mb-md text-weight-medium text-justify"
      v-html="$t('account.my_docs.disclaimer')"
    />

    <div class="row q-mb-xs">
      <q-space />
      <q-btn
        round
        icon="add"
        class="q-mr-md"
        color="black"
        @click="() => (showModal = true)"
      />
    </div>

    <q-card class="q-mx-md q-mb-lg " flat>
      <div class="q-pa-sm q-pl-md" v-html="$t('account.my_docs.docs')" />
      <q-separator />
      <div v-if="getUserDocuments.length">
        <div v-for="(item, i) in getUserDocuments" :key="i">
          <q-card
            flat
            class="q-pr-md q-pl-md"
            :class="isOdd(i + 1) ? 'bg-grey-2' : ''"
          >
            <div class="row no-wrap full-width items-center  q-pa-sm">
              <div>
                <b>{{ $t("account.my_docs.doc_type") }} </b>
                {{ item.slug_doc }}
              </div>
              <q-space />
              <div><q-icon name="today" /> {{ formatFullDate(item) }}</div>
            </div>
            <div class="q-pa-sm">
              <div>
                <b>{{ $t("account.my_docs.file_name") }} </b>
                <a :href="item.url" :download="item.original_file_name">{{
                  item.original_file_name
                }}</a>
              </div>
            </div>
            <div class="q-pa-sm" v-if="item.observation">
              <div
                class="text-weight-bold"
                v-html="$t('account.my_docs.observation')"
              />
              <div v-html="item.observation" />
            </div>
            <q-separator />
          </q-card>
        </div>
      </div>
      <div v-else class="q-pa-lg bg-grey-2 text-center">
        <div v-html="$t('account.my_docs.no_docs_submitted')" />
      </div>
    </q-card>
  </q-intersection>
  <upload-document-component
    v-model="showModal"
    :documents="getUserDocuments"
    :numOfPartnerDocs="getUserDocuments.length"
    @uploaded="closeModal()"
  />
</template>

<script>
import UploadDocumentComponent from "./UploadDocumentComponent.vue";
import { formatFullDate } from "@/shared/helpers/numbersManipulation";
import { useActions, useGetters } from "vuex-composition-helpers";
import PageTitle from "@/modules/main/components/page-title";
import { onMounted, ref } from "vue";

export default {
  name: "myDocuments",

  components: {
    PageTitle,
    UploadDocumentComponent,
  },

  setup() {
    const showModal = ref(false);

    const { fetchUserDocs, fetchDocsTypes } = useActions({
        fetchUserDocs: "account/fetchUserDocs",
        fetchDocsTypes: "account/fetchDocsTypes",
      }),
      { getUserDocuments } = useGetters({
        getUserDocuments: "account/getUserDocuments",
      });

    const isOdd = (num) => num % 2;

    onMounted(() => {
      fetchUserDocs();
      fetchDocsTypes();
    });

    return {
      showModal,
      fetchUserDocs,
      getUserDocuments,
      formatFullDate,
      isOdd,
      closeModal: () => (showModal.value = false),
    };
  },
};
</script>
