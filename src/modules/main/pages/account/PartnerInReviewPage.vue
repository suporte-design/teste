<template>
  <div class="bg-grey-4">
    <div class="q-pa-md">
      <message-default-component
        :data="{
          title: $t('account.analyzing_data'),
          message: $t('account.perfil_analyzing'),
        }"
      >
        <q-spinner-ball color="grey" size="10em" />
      </message-default-component>
    </div>
  </div>
</template>

<script>
import MessageDefaultComponent from "./components/MessageDefaultComponent.vue";
import { defineComponent } from "vue";

export default defineComponent({
  name: "PartnerInReviewPage",

  components: {
    MessageDefaultComponent,
  },
});
</script>

<style scoped lang="scss">
.title {
  font-size: 30pt;
  font-weight: bold;
}
.message {
  font-size: 14pt;
}

@media screen and (max-width: 1368px) {
  .title {
    font-size: 24pt;
  }
  .message {
    font-size: 10pt;
  }
}

@media screen and (max-width: 1280px) {
  .title {
    font-size: 20pt;
  }
}

@media screen and (max-width: 700px) {
  .title {
    font-size: 14pt;
  }
  .message {
    font-size: 12pt;
    text-align: justify;
  }
}
</style>
