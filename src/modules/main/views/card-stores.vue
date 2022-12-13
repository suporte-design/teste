<template>
  <q-btn dense flat class="no-wrap">
    <div class="row no-wrap items-center">
      <q-icon name="shopping_bag" />
      <span
        class="text-capitalize text-weight-regular row no-wrap"
        :style="$q.platform.is.mobile ? 'font-size: 0.9em' : ''"
      >
        {{ $t("global.my_store") }} 
      </span>
      <q-icon name="expand_more" />
    </div>
    <q-menu class="q-mt-lg" :offset="[10, 10]">
      <card-store
        v-if="links.length === 1"
        :link_store="getLink(links[0])"
        :me_store_params="me_store_params"
      />
      
      <q-tabs
        v-else-if="links.length > 1"
        v-model="tab"
        dense
        class="text-grey q-mt-sm"
        active-color="dark"
        indicator-color="grey-6"
        align="center"
        narrow-indicator
      >
        <q-tab
          class="text-capitalize"
          v-for="(link, key) in links"
          :key="key"
          :name="'store_' + key"
          :label="getName(link)"
        />
      </q-tabs>
      <div v-else>
        <div class="row" style="max-width: 300px">
          <q-spinner-gears class="q-ma-lg" color="grey" size="2.5em" />
          <div
            class="q-mr-lg text-weight-light text-subtitle2 width-fit-content-flex self-center text-grey"
          >
            {{ $t("partner.store_on_process") }}
          </div>
        </div>
        <q-linear-progress color="grey" indeterminate />
      </div>
      <q-tab-panels
        v-if="links.length > 1"
        class="bg-transparent"
        v-model="tab"
        animated
      >
        <q-tab-panel
          v-for="(link, key) in links"
          :key="key"
          class="no-scroll"
          :name="'store_' + key"
        >
          <card-store :link_store="getLink(link)" />
        </q-tab-panel>
      </q-tab-panels>
    </q-menu>
  </q-btn>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import CardStore from "@/modules/main/views/card-store";
import { ref, onMounted } from "vue";

const meStoreNamespaced = createNamespacedHelpers("me_store");
const { useGetters } = createNamespacedHelpers("partner");

export default {
  name: "card-stores",

  components: { CardStore },

  setup() {
    const { links } = useGetters({
        links: "getStoreLinks",
      }),
      { fetchParametersByKeys } = meStoreNamespaced.useActions([
        "fetchParametersByKeys",
      ]),
      { me_store_params } = meStoreNamespaced.useGetters({
        me_store_params: "getMeStoreParams",
      }),
      getName = (link) => {
        if (typeof link === "string") {
          const url = new URL(link),
            host = url.host.replace("www.", "");
          return host.split(".")[0];
        } else return link.name;
      },
      getLink = (link) => (typeof link === "string" ? link : link.content);

    onMounted(async () => {
      await fetchParametersByKeys({
        keys: ["whatsapp_group", "telegram_group"],
      });
    });

    

    return {
      me_store_params,
      links,
      getName,
      getLink,
      tab: ref("store_0"),
    };
  },
};
</script>
