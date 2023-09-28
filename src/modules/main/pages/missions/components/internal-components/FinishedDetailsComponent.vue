<template>
  <q-dialog transition-show="slide-up" transition-hide="slide-down" persistent>
    <q-card class="form">
      <div class="q-pa-xs">
        <q-card-section class="row items-center q-pb-lg">
          <div
            style="font-size: 14pt"
            class="text-uppercase text-grey-8 q-mt-sm"
            v-html="$t('missions.details')"
          />
          <q-space />
          <q-btn flat round dense color="red" icon="close" v-close-popup />
        </q-card-section>

        <q-separator class="q-mr-md q-ml-md" />

        <q-card-section class="q-pt-none q-mt-md">
          <div
            v-if="
              finished_details.status.status == 'awarded' ||
                finished_details.status.status == 'paid'
            "
          >
            <div
              class="bg-grey-4 default-rounded"
              v-if="finished_details.mission.credits_if_complete"
            >
              <q-item>
                <q-item-section side>
                  <q-avatar rounded size="48px">
                    <q-icon name="paid" class="icon" />
                  </q-avatar>
                </q-item-section>
                <q-item-section>
                  <q-item-label caption>
                    {{ $t("missions.paid_value_label") }}</q-item-label
                  >
                  <q-item-label>
                    {{
                      finished_details.value_paid != null
                        ? $t("missions.paid_value", {
                            value: finished_details.value_paid,
                          })
                        : "--,--"
                    }}</q-item-label
                  >
                </q-item-section>
                <q-item-section side>
                  <q-badge
                    rounded
                    class="text-uppercase q-pa-sm"
                    :color="
                      finished_details.value_paid != null ? 'green' : 'blue'
                    "
                    :label="
                      $t(
                        finished_details.value_paid != null
                          ? 'missions.paid_value_ok'
                          : 'missions.paid_value_waiting'
                      )
                    "
                  />
                </q-item-section>
              </q-item>
            </div>
          </div>

          <div
            v-if="
              finished_details.status.status == 'awarded' ||
                finished_details.status.status == 'paid'
            "
          >
            <div
              class="bg-grey-4 default-rounded q-mt-sm q-pb-xs"
              v-if="
                finished_details.mission.rewards &&
                  finished_details.mission.rewards.length
              "
            >
              <q-item>
                <q-item-section side>
                  <q-avatar rounded size="48px">
                    <q-icon name="redeem" class="icon" />
                  </q-avatar>
                </q-item-section>
                <q-item-section>
                  {{ $t("missions.reward_side_label") }}
                </q-item-section>
                <q-item-section side>
                  <q-badge
                    rounded
                    class="text-uppercase q-pa-sm"
                    :color="
                      finished_details.reward_sent_at != null ? 'green' : 'blue'
                    "
                    :label="
                      $t(
                        finished_details.reward_sent_at
                          ? 'missions.rewards_ok'
                          : 'missions.rewards_waiting'
                      )
                    "
                  />
                </q-item-section>
              </q-item>
              <div
                class="bg-white q-mr-md q-ml-md q-mb-md default-rounded"
                v-if="finished_details.reward_sent_at != null"
              >
                <div
                  v-html="$t('missions.shipping_details')"
                  class="q-mr-md q-ml-md q-pt-md text-weight-bold"
                />
                <div
                  v-html="finished_details.status_reason"
                  class="q-mr-md q-ml-md q-pt-md q-pb-md"
                />
              </div>
            </div>
          </div>

          <div v-html="$t('missions.show_finished_info')" class="q-mt-lg" />

          <div class="q-mt-md">
            <template v-for="(s, i) in finished_details.mission.steps" :key="i">
              <q-expansion-item
                icon="done"
                :expand="true"
                expand-separator
                switch-toggle-side
                :default-opened="false"
                :label="$t('missions.step', { value: s.sequence })"
              >
                <div class="row">
                  <div
                    class="col-12 col-md-6"
                    v-for="(c, i) in s.content[0].content_posted"
                    :key="i"
                  >
                    <current-itens-component :item="c" />
                  </div>
                </div>
              </q-expansion-item>
            </template>
          </div>
        </q-card-section>
      </div>
    </q-card>
  </q-dialog>
</template>

<script>
import CurrentItensComponent from "../item-components/CurrentItensComponent.vue";

export default {
  name: "FinishedDetailsComponent",

  components: {
    CurrentItensComponent,
  },

  props: {
    finished_details: {
      type: Object,
      required: true,
    },
  },
};
</script>

<style lang="scss" scoped>
.form {
  width: 900px;
  max-width: 80vw;
}
.icon {
  font-size: 25pt;
  margin-right: 2px;
}
.mobile {
  .form {
    min-width: 98vw;
  }
}
</style>
