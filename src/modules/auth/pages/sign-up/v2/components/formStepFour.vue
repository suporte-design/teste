<template>
  <q-intersection transition="slide-left">
    <Form
      class="column justify-between full-height"
      :initial-values="initialValues"
      :validation-schema="schema"
      @submit="onSubmit"
    >
      <q-card-section class="bg-grey-11 default-rounded q-mt-lg full-height">
        Registrar
      </q-card-section>

      <q-btn
        outline
        color="white"
        type="submit"
        :loading="in_request"
        :disable="in_request"
        :label="$t('global.register')"
        class="width-100 bg-grey-10 q-mt-lg q-pa-sm q-pr-lg q-pl-lg"
      />
    </Form>
  </q-intersection>
</template>

<script>
import { ref } from "vue";

export default {
  name: "formStepFour",

  emits: ["finished"],

  props: {
    typePerson: {
      require: true,
      type: Array,
    },
    slugReadyOnly: {
      required: true,
      type: Boolean,
    },
  },

  setup(props, root) {
    const categories = ref(false);

    const onSubmit = () => {
      root.emit("finished", {
        data: {
          categories,
        },
        goTo: 4,
      });
    };

    return {
      categories,
      onSubmit,
    };
  },
};
</script>
