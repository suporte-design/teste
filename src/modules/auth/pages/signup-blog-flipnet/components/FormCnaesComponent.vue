<template>
  <div v-if="cnaesGroups" class="cnaes">
    <span class="q-mt-sm title">
      <span>Selecione os Cnaes</span> 
      <span> ( Sua empresa deve possuir um ou mais dos Cnaes abaixo )</span>
    </span>

    <template v-for="(cnae, i) in cnaesGroups" :key="i">
      <div class="q-mt-sm text-bold text-pink-4 list-title" v-html="cnae.title" />
      <q-option-group :color="checkboxColor" type="checkbox" :size="checkboxSize" v-model="cnae.model"
        :options="cnae.options" class="option-group" v-on:update:model-value="clearOtherCnaes(i)" />
    </template>
  </div>
</template>

<script setup>
import { useActions, useGetters } from "vuex-composition-helpers";
import { ref, defineEmits, watch, defineProps } from "vue";
import { useI18n } from "vue-i18n";

const emit = defineEmits(["get-cnaes", "component-loaded"]);
defineProps({
  checkboxSize: {
    type: String,
    default: "sm"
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
}, { deep: true, immediate: true })


watch(() => cnaesGroups.value, (value) => {
  if (!value) return;

  const cnaes = value.map((cnae) => cnae.model).flat();
  emit("get-cnaes", cnaes);
}, { deep: true });


try {
    await fetchBlogSignUpSkeleton("flipnet")

    emit("component-loaded");
  } catch (error) {
    console.log('Houve um erro ao buscar os CNAES', error)
  }
</script>

<style lang="scss" scoped>
.cnaes {
  margin-top: 0.8rem !important;
}

.title {
  line-height: 1;
  font-weight: 600;

  span:first-child {
    font-size: clamp(0.75rem, 4vw, 0.8rem);
  }

  span:last-child {
    font-size: clamp(0.7rem, 3.5vw, 0.75rem) !important
  }
}

.list-title {
  font-size: clamp(0.7rem, 3.5vw, 0.75rem) !important;
  margin-top: 0.7rem !important;
  margin-bottom: 0.2rem
}

.q-option-group {
  display: grid;
  gap: 0.25rem
}

.q-option-group :deep(.q-checkbox__label) {
  font-size: clamp(0.6rem, 3.5vw, 0.65rem) !important;
  font-weight: 500
}

</style>
