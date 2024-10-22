<template>
  <div class="progress-bar-container">
    <q-linear-progress
      indeterminate
      rounded
      color="grey"
      class="q-mt-sm q-pa-sm"
      v-if="inRequest"
    />
    <div class="progress-bar" v-else>
      <div
        class="progress"
        :style="{ width: `${getCompletedPercentage()}%` }"
      />
    </div>
    <div class="step-labels">
      <div
        v-for="(stepLabel, i) in formStepsLabels"
        :key="i"
        class="step-label"
        :class="{
          active: step === stepLabel,
          completed: isStepCompleted(i),
        }"
        v-html="stepLabel"
      />
    </div>
  </div>
</template>

<script setup>
import { defineProps } from "vue";
import { useGetters } from "vuex-composition-helpers";

// Props
const props = defineProps({
  step: String,
  inRequest: Boolean,
});

// Getters from Vuex
const { formSteps, formStepsLabels } = useGetters({
  formSteps: "account/getParameterizedRegistrationSteps",
  formStepsLabels: "account/getParameterizedRegistrationStepsLabels",
});

// Methods
const getCompletedPercentage = () => {
  const currentIndex = formSteps.value.indexOf(props.step);
  const totalSteps = formSteps.value.length;
  return ((currentIndex + 1) / totalSteps) * 100;
};

const isStepCompleted = (stepIndex) => {
  return formSteps.value.indexOf(props.step) >= stepIndex;
};
</script>

<style scoped>
.progress-bar {
  height: 15px;
  background-color: #e0e0e0;
  border-radius: 5px;
  overflow: hidden;
  position: relative;
}

.progress {
  height: 100%;
  background-color: #4e4e4e;
  transition: width 0.3s ease;
}

.step-labels {
  display: flex;
  justify-content: space-between;
  margin-top: 8px;
}

.step-label {
  font-size: 8pt;
  color: #757575;
  text-align: center;
  width: 100%;
  transition: color 0.3s ease;
}

.step-label.active {
  color: #4e4e4e;
  font-weight: bold;
}

.step-label.completed {
  color: #444444;
}
</style>
