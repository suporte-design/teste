<template>
  <div class="title-content">
    <h1 class="text-subtitle1 q-mt-none q-mb-none">
      <span class="text-bold">{{ $t(greeting_time) }}</span
      >,
      <span class="text-capitalize">{{ first_name }}</span>
    </h1>
    <h2 class="text-subtitle2 q-mt-none">
      {{ nowDate }}
    </h2>
  </div>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
const { useGetters } = createNamespacedHelpers("auth");
import moment from "moment";
import { ref } from "vue";

export default {
  name: "DashTitle",

  setup() {
    const nowDate = ref(null),
      greeting_time = ref(null),
      setValue = () => {
        greeting_time.value = getGreetingTime();
        nowDate.value = moment().format("LLL");
        setTimeout(setValue, 60 * 1000);
      },
      { first_name } = useGetters({
        first_name: "getFirstname",
      }),
      getGreetingTime = () => {
        let data = [
            [22, "global.working_late"],
            [18, "global.good_evening"],
            [12, "global.good_afternoon"],
            [5, "global.good_morning"],
            [0, "global.early_bird"],
          ],
          hr = new Date().getHours();
        for (let i = 0; i < data.length; i++) {
          if (hr >= data[i][0]) {
            return data[i][1];
          }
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
