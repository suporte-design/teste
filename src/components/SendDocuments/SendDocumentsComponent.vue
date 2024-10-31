<template>
  <div v-show="formatOptions(docTypes, getUserDocuments).length">
    <div
      class="q-mb-md text-weight-bold"
      v-html="$t('signup.parameterized_registration.send_this_docs')"
    />
    <q-card flat bordered>
      <div v-show="formatOptions(docTypes, getUserDocuments).length">
        <q-list class="rounded-borders">
          <template
            v-for="(doc, i) in formatOptions(docTypes, getUserDocuments)"
            :key="i"
          >
            <q-expansion-item
              expand-separator
              :label="doc.label"
              header-class="bg-grey-2 text-black"
              expand-icon-class="text-black"
            >
              <CardToSendDoc
                :doc="doc"
                :fetchOrUpdateUser="fetchOrUpdateUser"
                :isParameterizedForm="isParameterizedForm"
                :uploadToAnotherCompany="uploadToAnotherCompany"
              />
            </q-expansion-item>
            <q-separator />
          </template>
        </q-list>
      </div>
    </q-card>
  </div>

  <div v-if="getUserDocuments.length">
    <div
      class="q-mb-md text-weight-bold"
      :class="{ 'q-mt-md': formatOptions(docTypes, getUserDocuments).length }"
      v-html="$t('signup.parameterized_registration.uploads')"
    />
    <div v-for="(item, i) in getUserDocuments" :key="i">
      <CardDocUploaded
        :item="item"
        :uploadToAnotherCompany="uploadToAnotherCompany"
      />
    </div>
    <div
      class="text-grey-7 q-pa-sm q-mt-sm text-italic"
      v-html="$t('account.my_docs.send_again')"
    />
  </div>

  <div
    v-show="!formatOptions(docTypes, getUserDocuments).length"
    class="q-mt-md bg-grey-3 q-pa-sm text-center"
  >
    <q-icon name="check" size="22px" class="q-mr-sm" />
    <span v-html="$t('signup.parameterized_registration.success_docs')" />
  </div>
</template>

<script setup>
import { useGetters } from "vuex-composition-helpers";
import { formatOptions } from "./setup";

import CardToSendDoc from "./components/CardToSendDoc.vue";
import CardDocUploaded from "./components/CardDocUploaded.vue";

import { defineProps } from "vue";

defineProps({
  fetchOrUpdateUser: {
    type: Boolean,
    default: false,
  },
  isParameterizedForm: {
    type: Boolean,
    default: false,
  },
  uploadToAnotherCompany: {
    type: Boolean,
    default: false,
  },
});

const { getUserDocuments, docTypes } = useGetters({
  getUserDocuments: "account/getUserDocuments",
  docTypes: "account/getDocTypes",
});
</script>
