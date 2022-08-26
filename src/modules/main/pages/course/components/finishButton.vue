<template>
  <div class="row justify-center">
    <q-btn
      class="q-ma-sm default-rounded text-weight-regular"
      unelevated
      color="dark"
      label="Marcar como concluido"
      @click="onButtonClick"
    />
  </div>
</template>
<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { notifyError, notifySuccess } from "@/shared/helpers/notify";

const { useActions } = createNamespacedHelpers("course");
export default {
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
<style lang="scss"></style>
