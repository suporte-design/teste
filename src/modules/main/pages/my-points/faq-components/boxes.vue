<template>
  <div class="row">
    <box
      v-for="question in questions"
      :key="question.id"
      :question="question"
    />
  </div>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import Box from "./box";

const { useGetters } = createNamespacedHelpers("my_points");

export default {
  name: "Boxes",

  components: { Box },

  setup() {
    const { questions } = useGetters({ questions: "getFaqQuestions" });

    return {
      questions,
    };
  },
};
</script>
