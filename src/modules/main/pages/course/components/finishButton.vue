<template>
  <div class="row justify-center">
    <q-btn
      class="q-ma-sm default-rounded text-weight-regular"
      unelevated
      color="dark"
      :label="$t('course.finish_buttom')"
      @click="onButtonClick"
    />
  </div>
</template>

<script>
import { notifyError, notifySuccess } from "@/shared/helpers/notify";
import { createNamespacedHelpers } from "vuex-composition-helpers";

const { useActions } = createNamespacedHelpers("course");

export default {
  name: "finishButton",

  setup() {
    const { finishClassAction } = useActions(["finishClassAction"]);

    return {
      onButtonClick() {
        finishClassAction()
          .then(() => {
            notifySuccess();
          })
          .catch(() => {
            notifyError();
          });
      },
    };
  },
};
</script>
