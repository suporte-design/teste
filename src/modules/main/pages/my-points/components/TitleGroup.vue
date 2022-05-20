<template>
  <div class="row justify-start items-center">
    <img
      class="icon-title-group"
      v-if="icon === 'money'"
      src="../assets/icons/money-icon.svg"
      alt=""
    />
    <img
      class="icon-title-group"
      v-if="icon === 'percent'"
      src="../assets/icons/percent-icon.svg"
      alt=""
    />
    <img
      class="icon-title-group"
      v-if="icon === 'calendar'"
      src="../assets/icons/calendar-icon.svg"
      alt=""
    />
    <img
      class="icon-title-group"
      v-if="icon === 'grafic'"
      src="../assets/icons/grafic-icon.svg"
      alt=""
    />
    <h3 class="title-info">{{ title }}</h3>
  </div>
</template>

<script>
export default {
  name: "title-group",
  props: {
    icon: {
      type: String,
      default: "",
    },
    title: {
      type: String,
      default: "",
    },
  },
};
</script>

<style lang="scss" scoped>
.title-info {
  margin-left: 0.5rem;
  font-size: 12pt;
  font-weight: 600;
}

.icon-title-group {
  width: 2%;
}

@media (max-width: 1200px) {
  .title-info {
    font-size: 10pt;
  }

  .icon-title-group {
    width: 7%;
  }
}
</style>
