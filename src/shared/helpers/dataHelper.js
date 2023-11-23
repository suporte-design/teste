import { reactive } from "vue";
export const dataHelper = reactive({
  helper: "",
  helperText(text) {
    if (!text) {
      this.helper = "";
    }
    this.helper = text;
  },
});
