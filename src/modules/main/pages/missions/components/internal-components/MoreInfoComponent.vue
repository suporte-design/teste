<script>
import { ref } from "vue";

export default {
  name: "MoreInfoComponent",

  props: {
    content_infos: {
      type: Object,
      required: true,
    },
  },

  setup() {
    const expanded = ref(false);

    return {
      expanded,
    };
  },
};
</script>

<template>
  <q-expansion-item
    v-model="expanded"
    icon="info"
    label="Visualizar informações do conteúdo"
    class="q-ma-sm bg-grey-4"
    style="border-radius: 10px"
  >
    <q-card>
      <q-card-section class="text-justify">
        <p
          v-html="$t('missions.title_content', { value: content_infos.title })"
        />
        <p
          v-html="
            $t('missions.description_content', {
              value: content_infos.description,
            })
          "
        />
      </q-card-section>
    </q-card>
  </q-expansion-item>
</template>
