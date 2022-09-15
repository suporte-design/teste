<template>
  <div class="title-content">
    <h1 class="text-subtitle1 q-mb-none">{{ title }}</h1>
    <h2 class="text-subtitle2 q-mt-none">
      {{ nowDate }}
    </h2>
  </div>
</template>

<script>
import moment from "moment";
import { ref } from "vue";

export default {
  name: "PageTitleSecundary",

  props: {
    title: {
      type: String,
      required: true,
    },
  },

  setup() {
    const nowDate = ref(null);

    const setValue = () => {
      nowDate.value = moment().format("LLL");
      setTimeout(setValue, 60 * 1000);
    };

    setValue();

    return {
      nowDate,
    };
  },
};
</script>

<style lang="scss" scoped>
.text-subtitle1 {
  font-size: 22px;
  color: #3e4956;
  font-weight: 300;
}
.text-subtitle2 {
  font-size: 15px;
  color: #3e4956;
  font-weight: 300;
  margin-top: 5px;
}

.mobile {
  .title-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
  }
  .text-subtitle1 {
    font-size: 15px;
    font-weight: 400;
    margin: 0;
  }
  .text-subtitle2 {
    font-size: 12px;
    font-weight: 300;
    margin: 0;
  }
}
</style>
