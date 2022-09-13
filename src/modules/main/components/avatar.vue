<template>
  <q-avatar v-if="photo" :size="size">
    <q-img :src="photo" />
  </q-avatar>
  <q-avatar
    v-else
    :size="size"
    :color="mapColorGroup(first_latter.toUpperCase().charCodeAt(0) - 65)"
  >
    <span class="text-white">{{ first_latter }}</span>
  </q-avatar>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";

const { useGetters } = createNamespacedHelpers("auth");

export default {
  name: "Avatar",

  props: {
    size: {
      type: String,
      default: "72px",
    },
  },

  setup() {
    const { first_latter, photo } = useGetters({
      photo: "getPhoto",
      first_latter: "getFirstLatter",
    });

    /**
     * when user photo not found user avatar by latter with a bg color mapped
     */
    const mapColorGroup = (n) =>
      ({
        0: "red",
        1: "pink",
        2: "purple",
        3: "deep-purple",
        4: "indigo",
        5: "light-blue",
        6: "cyan",
        7: "teal",
        8: "green",
        9: "light-green",
        10: "lime",
        11: "yellow",
        12: "amber",
        13: "deep-orange",
        14: "orange",
        15: "brown",
        16: "grey",
        17: "blue-grey",
        18: "deep-purple-11",
        20: "indigo-14",
        21: "dark",
        22: "pink-13",
        23: "purple-11",
      }[n]);

    return {
      photo,
      first_latter,
      mapColorGroup,
    };
  },
};
</script>
