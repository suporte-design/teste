<template>
  <div class="column justify-between q-pa-md bg-white text-ds-grey">
    <q-scroll-area style="height: 400px">
      <div class="row justify-between">
        <p class="text-weight-bold">Ranking de parceiros</p>
        <p class="text-weight-bold">Pontuações</p>
      </div>
      <q-table
        :dense="$q.screen.lt.md"
        :hide-bottom="true"
        :hide-header="true"
        id="table_reward_ranking"
        :loading="in_request"
        :rows="rows"
        :columns="columns"
        :bordered="false"
        flat
        row-key="name"
      >
        <template v-slot:body="props">
          <q-tr
            :props="props"
            :class="
              props.row.external_id.toString() === partnerId.toString()
                ? 'you'
                : ''
            "
          >
            <q-td key="photo" :props="props">
              <div class="row no-wrap items-center">
                <q-item-label class="q-mr-lg text-weight-bold"
                  >{{ props.rowIndex + 1 }}º</q-item-label
                >
                <q-avatar
                  size="50px"
                  font-size="32px"
                  color="grey-2"
                  text-color="grey-5"
                  icon="person"
                />
                <p class="q-ml-lg q-mb-none text-weight-regular text-grey-9">
                  {{ props.row.description }} ({{ props.row.external_id }})
                </p>
              </div>
            </q-td>
            <q-td key="total" :props="props">
              <span
                v-show="
                  props.row.external_id.toString() === partnerId.toString()
                "
                >Você</span
              >
            </q-td>
            <q-td key="total" :props="props">
              <p
                class="q-ml-lg q-mb-none text-weight-regular text-grey-9"
                v-html="props.row.total"
              ></p>
            </q-td>
          </q-tr>
        </template>
      </q-table>
    </q-scroll-area>
  </div>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { ref } from "vue";

const columns = [
  { name: "photo", label: "", sortable: false },
  { name: "description", label: "", field: "description", sortable: false },
  { name: "you", label: "", field: "you", sortable: false },
  { name: "total", label: "", field: "total", sortable: false },
];
const { useActions, useGetters } = createNamespacedHelpers("home");

export default {
  name: "RewardRanking",

  setup() {
    const { rows, partnerId } = useGetters({
        rows: "getRewardRanking",
        partnerId: "getPartnerId",
      }),
      in_request = ref(false),
      { fetchRewardRanking } = useActions(["fetchRewardRanking"]);

    in_request.value = true;
    fetchRewardRanking().finally(() => (in_request.value = false));

    return {
      columns,
      rows,
      partnerId,
      in_request,
    };
  },
};
</script>

<style lang="scss">
#table_reward_ranking {
  th {
    border: none !important;
  }
  tr {
    td {
      border: none !important;
    }
    border-color: transparent !important;
  }
  .you {
    background: #2f3235;
    * {
      color: #cacaca !important;
    }
  }
}
</style>
