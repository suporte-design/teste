<template>
  <q-dialog
    transition-show="slide-up"
    transition-hide="slide-down"
    seamless
    position="bottom"
  >
    <q-card style="width: 754px; max-width: 95vw; height: 540px">
      <div
        class="q-mx-md q-mt-md q-mb-xs text-center text-grey-8 row items-center self-center"
      >
        <q-space />
        <q-icon class="q-ma-xs q-ml-lg" name="forum"></q-icon>
        <span class="text-uppercase title">{{ customerService.title }}</span>
        <q-space />
        <q-btn icon="close" flat round dense v-close-popup />
      </div>
      <div class="text-grey-8 text-center">
        {{ customerService.description }}
      </div>
      <div class="row q-mx-md q-my-xs justify-center text-justify card-text">
        <q-card
          v-for="(item, i) in obj(JSON.parse(customerService.value).types)"
          :key="i"
          style="width: 250px; max-width: 95vw; height: 180px; cursor: pointer"
          class="q-ma-sm bg-grey-4 card_conteiner"
          @click="contacts(item.icon, item.value)"
          clicklable
        >
          <q-card-section>
            <q-img
              :src="url(item)"
              width="30px"
              height="30px"
              class="q-mr-md"
            ></q-img
            ><span class="text-uppercase">
              {{ keys(JSON.parse(customerService.value).types, i) }}</span
            >
          </q-card-section>
          <q-card-section>{{ item.subtext }} </q-card-section>
        </q-card>
      </div>
      <div class="text-center q-ma-sm">
        <span class="text-grey-8 text-caption">
          {{ customerService.footer }}</span
        >
      </div>
    </q-card>
  </q-dialog>
</template>

<script>
import { defineComponent } from "vue";
import {
  customerServiceChat,
  customerServiceEmail,
  customerServiceWhatsapp,
  customerServiceInstagram,
} from "@/shared/helpers/networks";

export default defineComponent({
  name: "CustomerService",

  props: {
    customerService: {
      required: true,
    },
  },

  setup() {
    const obj = (customerServiceObject) => {
        return Object.values(customerServiceObject);
      },
      keys = (customerServiceObject, index) => {
        return Object.keys(customerServiceObject)[index];
      },
      url = (customerServiceObject) => {
        return `/` + customerServiceObject.icon + `.png`;
      },
      contacts = (item, value) => {
        switch (item) {
          case "envelope":
            customerServiceEmail(value);
            break;
          case "whatsapp":
            customerServiceWhatsapp(value);
            break;
          case "instagram":
            customerServiceInstagram(value);
            break;
          case "chat":
            customerServiceChat(false);
            break;
        }
      };

    return { obj, keys, url, contacts };
  },
});
</script>

<style lang="scss" scoped>
$color: rgb(236, 236, 236);
.title {
  font-size: 18px;
  font-weight: bold;
}
.text-card {
  box-shadow: none;
}
.card_conteiner:hover {
  background-color: $color !important;
}
</style>
