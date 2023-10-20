<template>
  <div class="row q-mt-md">
    <div class="col-2" v-for="(e, i) in code" :key="i">
      <q-input
        filled
        placeholder="0"
        class="q-pa-sm"
        mask="X"
        v-model="e.char"
        style="font-size: 20pt; "
      />
    </div>
  </div>
</template>

<script>
import { ref, watch } from "vue";

export default {
  name: "GetCodeComponent",

  props: {
    data: {
      type: Object,
      required: true,
    },
  },

  emits: ["getCode"],

  setup(props, { emit }) {
    const code = ref([
      { char: "" },
      { char: "" },
      { char: "" },
      { char: "" },
      { char: "" },
      { char: "" },
    ]);

    const getCode = () => {
      const chars = code.value.map((i) => i.char);
      emit("getCode", chars.join(""));
    };

    watch(code.value, () => getCode());

    return { code, getCode };
  },
};
</script>
