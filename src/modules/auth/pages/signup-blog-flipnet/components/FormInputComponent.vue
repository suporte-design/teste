<template>
  <q-input
    dense
    filled
    lazy-rules="ondemand"
    v-model="input.value"
    :label="input.label"
    :hint="input.caption"
    :rules="input.rules"
    :mask="input.mask"
    :placeholder="input.placeholder"
    :type="input.type"
  />
</template>

<script setup>
import { defineProps, ref, watch, defineEmits } from "vue";

const emit = defineEmits(["input-change"]);

const props = defineProps({
  stepInput: {
    type: Object,
    required: true,
  },
});

const input = ref({ ...props.stepInput });

watch(input.value, (newValue) => emit("input-change", newValue));
</script>
