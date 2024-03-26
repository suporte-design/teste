<template>
  <div class="card-invite justify-between q-pa-md bg-white text-ds-grey">
    <SideTitleComponent
      :title="title"
      :class="{ 'title-small': !titleBorder }"
      :tooltip="tooltipText"
      :floating="false"
    />
    <slot></slot>
  </div>
</template>

<script>
import SideTitleComponent from "@/modules/main/components/SideTitleComponent";

export default {
  name: "DashAreaComponent",

  components: { SideTitleComponent },

  props: {
    title: {
      type: String,
      required: true,
    },
    titleBorder: {
      type: Boolean,
      default: true,
    },
    tooltipText: {
      type: String,
      default: "",
    },
  },
};
</script>

<style scoped>
.card-invite .title-small {
  text-transform: uppercase;
  font-size: 15px;
}
</style>
