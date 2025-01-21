<template>
  <div v-if="cnaesGroups">
    <template v-for="(cnae, i) in cnaesGroups" :key="i">
      <div class="q-mt-sm text-bold text-pink-4 list-title" v-html="cnae.title" />
      <q-option-group
        :color="checkboxColor"
        type="checkbox"
        :size="checkboxSize"
        v-model="cnae.model"
        :options="cnae.options"
        class="option-group"
        v-on:update:model-value="clearOtherCnaes(i)"
      />
    </template>
  </div>
</template>

<script setup>
import { useActions, useGetters } from "vuex-composition-helpers";
import { ref, defineEmits, watch, defineProps } from "vue";
import { useI18n } from "vue-i18n";

const emit = defineEmits(["get-cnaes"]);
defineProps({
  checkboxSize: {
    type: String,
    default: "md"
  },
  checkboxColor: {
    type: String,
    default: "pink-4"
  },
})

const { t } = useI18n();

const { signup_cnaes } = useGetters({
  signup_cnaes: "auth/getSignUpCnaes",
});

const { fetchBlogSignUpSkeleton } = useActions({
  fetchBlogSignUpSkeleton: "auth/fetchBlogSignUpSkeleton"
})

const cnaesGroups = ref(null);

function formatCnaes(cnaes) {
  return Object.values(cnaes).map((cnae, i) => {
    return {
      title: t("signup.cnaes." + i),
      type: t("signup.cnaes.type." + i),
      options: cnae.map((e) => ({
        label: e.description,
        value: e.external_id,
      })),
      model: [],
    };
  });
}

function clearOtherCnaes(index) {
  cnaesGroups.value.forEach((cnae, i) => {
    if (i !== index) cnae.model = [];
  });
}

watch(() => signup_cnaes.value, () => {
  cnaesGroups.value = formatCnaes(signup_cnaes.value);
})

watch(() => cnaesGroups.value, (value) => {
  if ( !value ) return;

  const cnaes = value.map((cnae) => cnae.model).flat();
  emit("get-cnaes", cnaes);
}, { deep: true });

try {
  await fetchBlogSignUpSkeleton("flipnet")
} catch (error) {
  console.log('Houve um erro ao buscar os CNAES', error)
}
</script>

<style lang="scss" scoped>
.option-group {
  font-size: 8pt !important;
  margin-top: -1px;
}
</style>
