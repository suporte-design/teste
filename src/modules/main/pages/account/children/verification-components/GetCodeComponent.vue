<template>
  <div class="row q-mt-md">
    <div class="col-2" v-for="(e, i) in code" :key="i">
      <q-input
        filled
        placeholder="0"
        class="q-pa-sm"
        mask="X"
        v-model="e.char"
        style="font-size: 20pt"
        @paste="handlePaste(i)"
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

    const handlePaste = (index) => {
      setTimeout(() => {
        const clipboardData = navigator.clipboard.readText();
        clipboardData.then((data) => {
          const chars = data.split("");
          chars.forEach((char, i) => {
            if (index + i < code.value.length) {
              code.value[index + i].char = char;
            }
          });
        });
      }, 0);
    };

    watch(code.value, () => getCode());

    return { code, getCode, handlePaste };
  },
};
</script>
