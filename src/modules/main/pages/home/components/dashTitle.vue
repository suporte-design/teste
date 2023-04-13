<template>
  <div class="title-content">
    <h1
      class="text-subtitle1 q-mt-none q-mb-none"
      v-html="
        $t('dashboard.greeting', {
          time: $t(`${greeting_time}`),
          name: first_name,
        })
      "
    />
    <h2 class="text-subtitle2 q-mt-none q-mb-none" v-html="nowDate" />
  </div>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import moment from "moment";
import { ref } from "vue";

const { useGetters } = createNamespacedHelpers("auth");

export default {
  name: "DashTitle",

  setup() {
    const nowDate = ref(null),
      greeting_time = ref(null);

    const setValue = () => {
        greeting_time.value = getGreetingTime();
        nowDate.value = moment().format("LLL");
        setTimeout(setValue, 60 * 1000);
      },
      { first_name } = useGetters({
        first_name: "getFirstname",
      });

    const getGreetingTime = () => {
      let data = [
          [22, "global.working_late"],
          [18, "global.good_evening"],
          [12, "global.good_afternoon"],
          [5, "global.good_morning"],
          [0, "global.early_bird"],
        ],
        hr = new Date().getHours();
      for (let i = 0; i < data.length; i++) {
        if (hr >= data[i][0]) return data[i][1];
      }
    };

    setValue();

    return {
      nowDate,
      first_name,
      greeting_time,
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
