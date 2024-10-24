<template>
  <div v-show="formatOptions(docTypes, getUserDocuments).length">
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
              <CardToSendDoc :doc="doc" />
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
      <q-card flat bordered class="q-pa-md" :class="{ 'bg-grey-2': isOdd(i) }">
        <div class="row items-center">
          <div class="q-ml-sm">
            {{ getDocName(item.slug_doc, docTypes) }}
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

          <DeleteDoc :item="item" />
        </div>
      </q-card>
    </div>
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
import { getDocName, formatOptions, isOdd } from "./setup";
import { defineProps } from "vue";
import CardToSendDoc from "./components/CardToSendDoc.vue";
import DeleteDoc from "./components/DeleteDoc.vue";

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

const { getUserDocuments, docTypes } = useGetters({
  getUserDocuments: "account/getUserDocuments",
  docTypes: "account/getDocTypes",
});
</script>
