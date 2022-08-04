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
                <q-icon size="1.5em" name="monetization_on" />
              </q-item-section>
              <q-item-section>
                <span class="text-weight-light relative-position">{{
                  $t("dashboard.card_user.how_to_earn")
                }}</span>
              </q-item-section>
            </q-item>

            <q-separator />

            <q-item>
              <q-item-section avatar>
                <q-icon size="1.5em" name="receipt_long" />
              </q-item-section>
              <q-item-section>
                <q-item-label class="text-no-wrap q-pr-md"
                  ><span
                    class="text-weight-light relative-position"
                    v-html="
                      $t('dashboard.card_user.my_points', { value: allCred })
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
import { computed } from "vue";

const { useState, useActions } = createNamespacedHelpers("auth");
const { useGetters } = createNamespacedHelpers("home");
export default {
  name: "card-user",
  components: { Avatar },
  setup() {
    const { points } = useGetters({
      points: "getRewardPoints",
    });

    const allCred = points;

    const { user } = useState(["user"]),
      firstName = computed(() => {
        if (user.value) {
          return user.value.nome.split(" ")[0];
        } else return "----";
      });

    const { signOutAction } = useActions(["signOutAction"]);

    function signOut() {
      signOutAction().finally(() => location.reload());
    }

    return {
      user,
      firstName,
      signOut,
      allCred,
    };
  },
};
</script>
<style scoped>
.item-align {
  padding-right: 40px;
}
</style>
