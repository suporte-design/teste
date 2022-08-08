<template>
  <q-btn round dense flat :ripple="false">
    <avatar size="24px" />
    <div
      v-if="!$q.platform.is.mobile"
      class="text-weight-medium text-capitalize q-ml-sm"
    >
      {{ firstName }}
      <q-icon name="expand_more"></q-icon>
    </div>
    <q-menu
      class="q-mt-lg full-width default-rounded"
      max-width="300px"
      :offset="[5, 10]"
    >
      <div class="row no-wrap q-pa-md">
        <div class="column">
          <q-list>
            <q-item
              clickable
              v-close-popup
              :to="{ name: 'account.personal-info' }"
            >
              <q-item-section avatar>
                <q-icon size="1.5em" name="account_circle" />
              </q-item-section>
              <q-item-section>
                <span class="text-weight-light relative-position">{{
                  $t("dashboard.card_user.my_account")
                }}</span>
              </q-item-section>
              <q-item-section side>
                <q-item-label class="bg-grey-2 q-pa-sm" caption>{{
                  $t("dashboard.card_user.id", { id: user.parceiro })
                }}</q-item-label>
              </q-item-section>
            </q-item>
            <q-item clickable v-close-popup :to="{ name: 'my-points.how-get' }">
              <q-item-section avatar>
                <q-icon size="1.5em" name="timeline" />
              </q-item-section>
              <q-item-section>
                <span class="text-weight-light relative-position">{{
                  $t("dashboard.card_user.how_to_earn")
                }}</span>
              </q-item-section>
            </q-item>

            <q-separator />

            <q-item class="text-weight-bolder">
              <q-item-section avatar>
                <q-icon size="1.5em" name="monetization_on" />
              </q-item-section>
              <q-item-section>
                <q-item-label class="text-no-wrap q-pr-md"
                  ><span
                    class="relative-position"
                    v-html="
                      $t('dashboard.card_user.my_points', {
                        value: totalPoints,
                      })
                    "
                  >
                  </span
                ></q-item-label>
              </q-item-section>
            </q-item>
            <q-separator />

            <!--<q-item clickable v-close-popup>
              <q-item-section avatar>
                <q-icon size="1.5em" name="emoji_events" />
              </q-item-section>
              <q-item-section><span class="text-weight-light">Ver Progresso</span></q-item-section>
              <q-item-section side>
                <q-item-label class="bg-grey-2 q-pa-sm text-subtitle-small" caption :style="{width: '60px'}">Nivel 5</q-item-label>
              </q-item-section>
            </q-item>-->

            <!--            <q-item clickable v-close-popup>
              <q-item-section avatar>
                <q-icon size="1.5em" name="settings" />
              </q-item-section>
              <q-item-section><span class="text-weight-light">Configurações</span></q-item-section>
            </q-item>
            <q-item clickable v-close-popup>
              <q-item-section avatar>
                <q-icon size="1.5em" name="headset_mic" />
              </q-item-section>
              <q-item-section><span class="text-weight-light">Suporte</span></q-item-section>
            </q-item>-->
            <q-item clickable v-close-popup @click="signOut">
              <q-item-section avatar>
                <q-icon size="1.5em" name="logout" />
              </q-item-section>
              <q-item-section
                ><span class="text-weight-light">{{
                  $t("dashboard.card_user.exit")
                }}</span></q-item-section
              >
            </q-item>
          </q-list>
        </div>
      </div>
    </q-menu>
  </q-btn>
</template>
<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import Avatar from "@/modules/main/components/avatar";
import { computed, onMounted } from "vue";

const { useState } = createNamespacedHelpers("auth");
import { useActions, useGetters } from "vuex-composition-helpers";

export default {
  name: "card-user",
  components: { Avatar },
  setup() {
    const { totalPoints } = useGetters({
        totalPoints: "home/getRewardPoints",
      }),
      { user } = useState(["user"]),
      firstName = computed(() =>
        user.value ? user.value.nome.split(" ")[0] : "----"
      ),
      { signOutAction, totalPointsAction } = useActions({
        signOutAction: "auth/signOutAction",
        totalPointsAction: "home/fetchRewardBalance",
      }),
      signOut = () => {
        signOutAction().finally(() => location.reload());
      };

    onMounted(() => {
      totalPointsAction();
    });

    return {
      user,
      firstName,
      signOut,
      totalPoints,
      totalPointsAction,
    };
  },
};
</script>
<style scoped></style>
