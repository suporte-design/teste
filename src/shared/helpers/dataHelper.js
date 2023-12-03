import { reactive } from "vue";

export const dataHelper = reactive({
  helper: "",

  helperText(text) {
    this.helper = text;
  },
});
