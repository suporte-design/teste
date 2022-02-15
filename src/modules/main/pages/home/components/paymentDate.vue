<template >
  <div class="dash-paymentDay row bg-white text-uppercase text-weight-medium">
    <span class="text">
      {{ `${$t("dashboard.payment_date_label")}: ${date}` }}</span
    >
  </div>
</template>
 
<script>
import moment from "moment";
import { ref } from "vue";

export default {
  props: {
    closure: {
      type: Object,
      required: true,
    },
  },

  setup(props) {
    const date = ref(
      moment(props.closure.period.due_date).format("DD/MM/YYYY")
    );

    return {
      date,
      moment: moment,
    };
  },
};
</script>

<style lang="scss">
.dash-paymentDay {
  padding: 8px;
  .text {
    font-size: 0.8em;
    font-weight: bolder;
    color: #2f2f2f;
    text-align: right;
    margin: 0px 0px 0px auto;
  }
}

.mobile {
  .text {
    font-size: 0.6em;
  }
}
</style>
