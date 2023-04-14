<template>
  <div class="card-link">
    <span> {{ link_store }}</span>
  </div>
  <q-list style="min-width: 100px">
    <div v-for="(item, i) in me_store_params" :key="i">
      <q-item v-if="item.value" :key="i" target="_blank" :href="item.value">
        <q-item-section avatar>
          <q-avatar>
            <q-icon :name="$t(`card_store_menu.social.${item.icon}`)" />
          </q-avatar>
        </q-item-section>
        <q-item-section class="text-uppercase">
          {{ item.description }}
        </q-item-section>
      </q-item>
    </div>
    <q-separator />

    <q-item
      tag="a"
      v-ripple
      clickable
      target="_blank"
      v-if="link_store"
      :href="link_store"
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
import BarShare from "@/modules/main/components/barShare";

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
      type: Array,
      required: true,
    },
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
