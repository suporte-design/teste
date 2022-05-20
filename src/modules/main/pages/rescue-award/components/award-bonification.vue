<template>
  <div class="body-content">
    <div class="row">
      <div class="col-12 col-md-2 image-align q-mb-md">
        <q-img width="13em" src="/awards-icons/award_bonification.png" />
      </div>
      <div class="col-12 col-md-7">
        <p>
          <span class="text-weight-bolder">Valor bruto: </span
          >{{ toMoneyLabel(reward.finantial_value) }}
        </p>
        <div class="text-h6 q-mb-sm">
          {{ reward.title }}
        </div>

        <p class="q-pr-sm text-justify">
          {{ $t("my_points.awards.bonification_award") }}
        </p>
      </div>
      <div class="col-12 col-md-3 text-data">
        <p>
          <span class="text-weight-bold">
            {{
              $t("my_points.awards.infos.get_date", {
                date: formatDate(reward.reward_created_at),
              })
            }}
          </span>
        </p>
        <p v-if="reward.money_due_date != null">
          <span class="text-weight-bold">
            {{
              $t("my_points.awards.infos.prev_payment_date", {
                date: formatDate(reward.money_due_date),
              })
            }}
          </span>
        </p>
        <p v-if="reward.date_money_liquidated_at != null">
          <span class="text-weight-bold">
            {{
              $t("my_points.awards.infos.free_date", {
                date: formatDate(reward.date_money_liquidated_at),
              })
            }}
          </span>
        </p>
        <p v-if="reward.partner_email != null">
          <span class="text-weight-bold">
            {{
              $t("my_points.awards.infos.send_email", {
                email: reward.partner_email,
              })
            }}
          </span>
        </p>
      </div>
    </div>
  </div>
</template>
<script>
import { toMoneyLabel } from "@/shared/helpers/numbersManipulation";
import moment from "moment";
import { ref } from "vue";

export default {
  props: {
    reward: {
      type: Object,
      required: true,
    },
  },

  setup() {
    const formatDate = (date) => {
      return moment(date).format("DD/MM/YYYY  HH:mm:ss");
    };

    const formatPrevDate = (date) => {
      return moment(date).format("DD/MM/YYYY");
    };

    return {
      formatDate,
      formatPrevDate,
      toMoneyLabel,
      ref,
    };
  },
};
</script>
<style scoped>
.body-content {
  background-color: white;
  padding: 20px;
}
p {
  font-size: 12pt;
}
.image-align {
  text-align: center;
}
.show-more {
  color: blue;
  font-weight: bolder;
}
.text-data {
  text-align: right;
}
@media only screen and (max-width: 1090px) {
  .image-align {
    text-align: center;
  }
  .text-data {
    text-align: left;
  }
}
</style>