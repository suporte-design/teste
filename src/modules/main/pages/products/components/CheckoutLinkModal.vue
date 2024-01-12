<template>
  <q-dialog persistent>
    <q-card style="width: 400px;">
      <q-bar class="bg-black text-white">
        <q-space />
        <q-btn dense flat icon="close" v-close-popup>
          <q-tooltip class="bg-grey text-white">{{
            $t("global.close")
          }}</q-tooltip>
        </q-btn>
      </q-bar>
      <q-card-section
        class="q-pt-none q-pa-md q-ma-md default-rounded bg-grey-4 text-center"
      >
        O link de checkout foi gerado com sucesso!
      </q-card-section>
      <q-card-actions align="center">
        <q-btn
          label="Copiar"
          color="black"
          @click="copyLink"
          icon="content_copy"
        />
        <q-btn
          label="Acessar"
          color="primary"
          @click="accessLink"
          icon="computer"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";

const { useGetters } = createNamespacedHelpers("products");

export default {
  name: "CheckoutLinkModal",

  setup() {
    const { getCheckoutLink } = useGetters(["getCheckoutLink"]);

    const copyLink = () => {
      const checkoutLink = getCheckoutLink.value;

      let textArea = document.createElement("textarea");
      textArea.value = checkoutLink;
      document.body.appendChild(textArea);
      textArea.select();

      try {
        document.execCommand("copy");
        console.log("Link copiado com sucesso!");
      } catch (error) {
        console.error("Erro ao copiar o link:", error);
      } finally {
        document.body.removeChild(textArea);
      }
    };

    const accessLink = () => window.open(getCheckoutLink.value, "_blank");

    return {
      copyLink,
      accessLink,
    };
  },
};
</script>
