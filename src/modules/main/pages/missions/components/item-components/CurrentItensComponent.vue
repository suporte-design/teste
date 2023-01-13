<template>
  <a
    target="_blank"
    :href="item.url_post ? item.url_post : ''"
    style="text-decoration: none; color: black"
  >
    <q-item class="item bg-grey-4 q-ma-sm">
      <q-item-section avatar>
        <q-avatar>
          <img
            :src="
              $t('image_links.mission_targets', {
                value: item.target.target?.toLocaleLowerCase(),
              })
            "
          />
        </q-avatar>
      </q-item-section>
      <q-item-section>
        {{ item.target.target }}
      </q-item-section>
      <q-item-section side>
        <q-icon name="arrow_right" />
      </q-item-section>
    </q-item>
  </a>
</template>

<script>
export default {
  name: "CurrentItensComponent",

  props: {
    item: {
      type: Object,
      required: true,
    },
  },

  setup() {
    const getTimlineIcon = (status, i) => {
        switch (status) {
          case "Content_to_be_improved":
            return i == 0 ? "info" : "flag";
          case "Content_approved":
            return "check";
          default:
            return "pending";
        }
      },
      getTimlineColor = (status, i) => {
        switch (status) {
          case "Content_to_be_improved":
            return i == 0 ? "orange" : "red";
          case "Content_approved":
            return "green";
          default:
            return "";
        }
      };

    return { getTimlineIcon, getTimlineColor };
  },
};
</script>

<style scoped lang="scss">
.item {
  border-radius: 10px;
}
</style>
