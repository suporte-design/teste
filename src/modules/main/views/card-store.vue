<template>
  <div class="card-link">
    <span> {{ link_store }}</span>
  </div>
  <q-list style="min-width: 100px">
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
        Abrir em nova guia
      </q-item-section>
      <q-item-section avatar>
        <q-icon name="open_in_new" />
      </q-item-section>
    </q-item>
  </q-list>
  <q-item-section class="q-pa-md">
    <q-item-label class="q-mb-lg">
      Compartilhar em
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
