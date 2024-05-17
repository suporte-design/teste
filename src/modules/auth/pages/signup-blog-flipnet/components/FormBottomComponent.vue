<template>
  <q-card-section class="text-center">
    <div style="margin-top: -30px">
      <h6>
        <span class="text-weight-bolder">Crie sua conta</span><br />
        <div class="text-weight-light">
          Em apenas
          <span class="text-uppercase text-weight-bold color-pink"
            >3 passos</span
          >
        </div>
      </h6>
      <img
        :src="getStepImage"
        alt="Flipnet Signup Steper"
        class="full-width"
        style="margin-top: -40px"
      />
    </div>
    <hr />
  </q-card-section>
</template>

<script setup>
import { computed, defineProps } from "vue";
import step1 from "@/assets/steps/1.png";
import step2 from "@/assets/steps/2.png";
import step3 from "@/assets/steps/3.png";

const props = defineProps({
  step: {
    type: Number,
    default: 1,
  },
});

const getStepImage = computed(() => {
  switch (props.step) {
    case 1:
      return step1;
    case 2:
      return step2;
    case 3:
      return step3;
    default:
      return null;
  }
});
</script>

<style lang="scss" scoped>
$pink: #f16192;

.color-pink {
  color: $pink;
}

.full-width {
  width: 100%;
}
</style>
