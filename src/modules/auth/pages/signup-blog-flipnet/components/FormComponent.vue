<template>
  <q-card class="form">
    <FormTopComponent :step="step" />
    <q-form @submit="onSubmit" greedy>
      <q-card-section>
        <FormStepOneComponent v-if="step == 1" @saveForm="handlePayload" />
        <FormStepTwoComponent
          v-if="step == 2"
          @saveForm="handlePayload"
          @returnForm="step--"
          :selectedPartnerType="selectedPartnerType"
          @setSelectedPartnerType="selectedPartnerType = $event"
        />
        <FormStepThreeComponent
          v-if="step == 3"
          @saveForm="handlePayload"
          @returnForm="step--"
        />
      </q-card-section>
    </q-form>
    {{ payload }}
    <button @click="step++">go</button><button @click="step--">return</button>
  </q-card>
</template>

<script setup>
import FormStepThreeComponent from "./steps/FormStepThreeComponent.vue";
import FormStepTwoComponent from "./steps/FormStepTwoComponent.vue";
import FormStepOneComponent from "./steps/FormStepOneComponent.vue";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import FormTopComponent from "./FormTopComponent.vue";
import { onMounted, ref } from "vue";

const { useActions } = createNamespacedHelpers("auth");

const step = ref(2);
const selectedPartnerType = ref("pf");
const payload = ref({});

const { fetchBlogSignUpSkeleton } = useActions(["fetchBlogSignUpSkeleton"]);

function handlePayload(stepData) {
  payload.value = { ...payload.value, ...stepData };
}

function onSubmit() {
  if (step.value < 2) step.value++;
  else {
    console.log(payload.value);
    step.value++;
  }
}

onMounted(() => fetchBlogSignUpSkeleton("flipnet"));
</script>

<style lang="scss" scoped>
.form {
  border-radius: 20px;
  padding-bottom: 20px;
}
</style>
