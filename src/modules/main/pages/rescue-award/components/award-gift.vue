<template>
  <div class="body-content">
    <div class="row">
      <div class="col-12 col-md-2 image-align q-mb-md">
        <q-img width="13em" :src="getGiftImage(reward.imagens)" />
      </div>
      <div class="col-12 col-md-7">
        <p>
          <span class="text-weight-bolder">Valor de: </span
          >{{ toMoneyLabel(reward.finantial_value) }}
        </p>
        <div class="text-h6 q-mb-sm">
          {{ reward.produto_nome }}
        </div>
        <p class="q-pr-sm text-justify" v-if="!showMore">
          {{ formatDescription(reward.descricao) }}..
          <a href="#" class="show-more" @click.prevent="showMore = !showMore"
            >Ver Mais</a
          >
        </p>
        <p class="q-pr-sm text-justify" v-else>
          {{ reward.descricao }}..
          <a href="#" class="show-more" @click.prevent="showMore = !showMore"
            >Ver Menos</a
          >
        </p>
        <award-more-info
          :moreinfo="JSON.parse(reward.informacoes_adicionais).Informacao"
        />
      </div>

      <div class="col-12 col-md-3 text-data">
        <p v-if="reward.partner_email != null">
          <span class="text-weight-bold">
            {{
              $t("my_points.awards.infos.send_email", {
                email: reward.partner_email,
              })
            }}
          </span>
        </p>
        <p>
          <span class="text-weight-bold">
            {{
              $t("my_points.awards.infos.get_date", {
                date: formatDate(reward.reward_created_at),
              })
            }}
          </span>
        </p>
        <p v-if="reward.date_giftty_liquidated_at != null">
          <span class="text-weight-bold">
            {{
              $t("my_points.awards.infos.free_date", {
                date: formatDate(reward.date_giftty_liquidated_at),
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
import AwardMoreInfo from "./award-more-info.vue";
import moment from "moment";
import { ref } from "vue";

export default {
  props: {
    reward: {
      type: Object,
      required: true,
    },
  },

  components: { AwardMoreInfo },

  setup() {
    const showMore = ref(false);
    const getGiftImage = (json) => {
      if (json != null) {
        return JSON.parse(json).g;
      }
      return "/awards-icons/img_not_found.png";
    };

    const formatDescription = (txt) => {
      return txt.substring(0, 200);
    };

    const formatDate = (date) => {
      return moment(date).format("DD/MM/YYYY  HH:mm:ss");
    };

    return {
      getGiftImage,
      formatDescription,
      formatDate,
      toMoneyLabel,
      showMore,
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
    padding-top: 20px;
  }
}
</style>