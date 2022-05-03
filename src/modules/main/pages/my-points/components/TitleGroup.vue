<template>
  <div class="row justify-start items-center">
    <img class="icon-title-group" v-if="icon === 'money'" src="../assets/icons/money-icon.svg" alt=""/>
    <img class="icon-title-group" v-if="icon === 'percent'" src="../assets/icons/percent-icon.svg" alt=""/>
    <img class="icon-title-group" v-if="icon === 'calendar'" src="../assets/icons/calendar-icon.svg" alt=""/>
    <img class="icon-title-group" v-if="icon === 'grafic'" src="../assets/icons/grafic-icon.svg" alt=""/>
    <h3 class="title-info">{{ title }}</h3>
  </div>
</template>

<script>
export default {
  name: 'title-group',
  props: {
    icon: {
      type: String,
      default: ''
    },
    title: {
      type: String,
      default: ''
    }
  }
}
</script>

<style lang="scss" scoped>
.title-info {
  margin-left: 1rem;
  font-size: 1rem;
  font-weight: 600;
}

.icon-title-group {
  width: 7%;
}

@media (min-width: 700px) {
  .title-info {
    font-size: 1.8rem !important;
  }
}

@media (min-width: 1200px) {
  .icon-title-group {
    width: 4%;
  }

  .title-info {
    font-size: 1.4rem !important;
  }
}

@media (min-width: 1500px) {
  .icon-title-group {
    width: 2%;
  }
}
</style>
