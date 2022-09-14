<template>
  <div
    class="flex flex-center paginator-component q-pa-lg "
    v-if="resource.last_page > 1"
  >
    <q-pagination
      color="black"
      v-model="current"
      :disable="disabled"
      @update:model-value="onUpdatedValue"
      :max-pages="$q.platform.is.mobile ? 7 : 10"
      :max="resource.last_page"
      direction-links
    />
  </div>
</template>

<script>
import { ref } from "vue";

export default {
  name: "Pagination",

  props: {
    disabled: {
      type: Boolean,
    },
    resource: {
      type: Object,
    },
    repository: {
      type: Function,
    },
  },

  setup(props) {
    const current = ref(props.resource.current_page);

    const onUpdatedValue = (value) => {
      props.repository({ page: value });
    };

    return {
      current,
      onUpdatedValue,
    };
  },
};
</script>

<style lang="scss">
.mobile {
  .paginator-component {
    padding-right: 0;
    padding-left: 0;
    .q-pagination {
      .q-btn-item {
        font-size: 10px;
      }
    }
  }
}
</style>
