<template>
  <DashAreaComponent title="Meus links" :titleBorder="false">
    <q-list bordered v-if="allLinks.length > 1">
      <q-item v-for="(link, i) in allLinks" :key="i">
        <q-item-section avatar top>
          <img
            :src="link.link_company_image"
            style="width: 90px; height: 35px;"
          />
        </q-item-section>

        <q-item-section>
          <q-item-label lines="1">{{ link.link_store }}</q-item-label>
        </q-item-section>

        <q-item-section side>
          <q-icon
            name="link"
            color="black"
            class="share-icon"
            @click="accessLink(link.link_store)"
          />
        </q-item-section>
        <q-item-section side>
          <q-icon
            name="share"
            color="black"
            class="share-icon"
            @click="nativeShare('Link', link.link_store)"
          />
        </q-item-section>
      </q-item>
    </q-list>
    <div
      class="row text-center justify-center q-ma-lg q-mt-lg"
      v-if="allLinks.length == 1"
    >
      <q-icon name="shopping_bag" style="font-size: 70px;" color="black" />
      <p class="q-ma-lg full-width link-txt text-uppercase">
        Link da sua loja
      </p>
      <p
        class="full-width text-uppercase link-txt"
        style="margin-top: -15px; font-size: 10pt;"
      >
        20 visitas
      </p>
      <q-btn
        label="Acessar"
        icon="link"
        class="text-white q-mr-md"
        color="blue-8"
      />
      <q-btn
        label="Compartilhar"
        icon="share"
        class="text-white"
        color="black"
        @click="nativeShare('Link', allLinks[0].link_store)"
      />
    </div>
    <div
      class="row text-center justify-center q-ma-lg q-mt-xl"
      v-if="allLinks.length == 0"
    >
      <q-icon name="shopping_bag" style="font-size: 70px;" color="black" />
      <p class="q-ma-lg full-width link-txt">
        Não há links disponíveis
      </p>
    </div>
  </DashAreaComponent>
</template>

<script>
import DashAreaComponent from "./DashAreaComponent.vue";
import { nativeShare } from "@/shared/helpers/navigatorHelpers";

export default {
  name: "MyLinksComponent",

  components: { DashAreaComponent },

  props: {
    allLinks: {
      type: Array,
      required: true,
    },
  },

  setup() {
    const accessLink = (link) => {
      window.open(link, "_blank");
    };

    return { accessLink, nativeShare };
  },
};
</script>

<style scoped>
.share-icon {
  cursor: pointer;
}
.link-txt {
  color: black;
}
</style>
