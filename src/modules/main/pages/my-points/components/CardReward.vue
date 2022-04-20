<template>
  <div class="card-reward col-12 col-md-6 col-lg-4 column justify-around items-center">
    <span style="width: 80%; padding: 2rem 0 0; text-align: center; font-size: 1.4rem; font-weight: 600; color: #000000aa">{{ title }}</span>
    <img src="../assets/icons/sinalization.svg" alt=""/>
    <span class="info-text" style="width: 80%; text-align: center; font-size: 1.2rem; font-weight: 400; color: #000">{{ subTitle }}</span>
    <span class="info-text info-text-bottom" style="font-size: 0.8rem">{{ label }}</span>
  </div>
</template>
<script>
export default {
  name: 'card-reward',
  props: {
    title: {
      type: String,
      default: ''
    },
    subTitle: {
      type: String,
      default: ''
    },
    label: {
      type: String,
      default: ''
    },
  }
}
</script>
<style lang="scss" scoped>
.card-reward {
  width: 90%;
  background-color: white;
  margin: 2rem auto 0;
  box-shadow: 0 2px 2px 2px #00000033;
  border-radius: 15px;
}

.info-text {
  padding: 1rem 0;
  font-size: 0.9rem;
  font-weight: 500;
  color: #000000cc;
  display: flex;
}

.info-text-bottom {
  font-size: 0.8rem !important;
}

@media (min-width: 720px) {
  .card-reward {
    width: 40%;
  }

  .info-text-bottom {
    font-size: 1rem !important;
  }
}

@media (min-width: 1366px) {
  .card-reward {
    width: 30%;
  }
}

@media (min-width: 1500px) {
  .card-reward {
    width: 23%;
  }
}
</style>