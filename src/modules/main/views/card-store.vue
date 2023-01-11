<template>
  <div class="card-link">
    <span> {{ link_store }}</span>
  </div>
  <q-list style="min-width: 100px">
    <div v-if="socialMedia.length > 0">
    <template  v-for="(item, i) in socialMedia">
      <q-item
      v-if="item.value"
       
        :key="i"
        target="_blank"
        :href="item.value"
      >
        <q-item-section avatar>
          <q-avatar>
            <q-img :src="item.icon" height="20px" width="20px" />
          </q-avatar>
        </q-item-section>
        <q-item-section class="text-no-wrap">
          {{ item.text }}
        </q-item-section>
      </q-item></template>
      <q-separator></q-separator></div>
    
    <q-item
      target="_blank"
      tag="a"
      v-if="link_store"
      :href="link_store"
      clickable
      v-ripple
      active-class="menu-item-active"
    >
      <q-item-section>
        {{ $t("card_store_menu.open_on_new_window") }}
      </q-item-section>
      <q-item-section avatar>
        <q-icon name="open_in_new" />
      </q-item-section>
    </q-item>
  </q-list>
  <q-item-section class="q-pa-md">
    <q-item-label class="q-mb-lg">
      {{ $t("card_store_menu.share") }}
    </q-item-label>
    <bar-share title="" description="" :link="link_store" />
  </q-item-section>
</template>

<script>
import i18n from "@/i18n/wrappers/i18n";

import BarShare from "@/modules/main/components/barShare";
import { ref } from "vue";
const t = i18n.global.t;

export default {
  name: "card-store",

  components: {
    BarShare,
  },

  props: {
    link_store: {
      required: true,
    },
    me_store_params: {
      type: Object,
    },
  },
  setup(props) {
    const socialMedia = ref([]);

    Object.values(props.me_store_params).forEach((element) => {
      socialMedia.value.push(element);
    });

    socialMedia.value.forEach((e, i) => {
      socialMedia.value[i]["text"] = t(`card_store_menu.social.${i}.text`);
      socialMedia.value[i]["icon"] = t(
        `card_store_menu.social.${i}.s3_asset_icon`
      );
    });
    return {
      socialMedia,
    };
  },
};
</script>

<style lang="scss" scoped>
.card-link {
  padding: 10px;
  display: flex;
  word-break: break-all;
  flex-wrap: nowrap;
  background: #2a2a2a;
  color: #9e9e9e;
  overflow: auto;
  max-width: 270px;
  span {
    min-width: 300px;
  }
}
</style>
