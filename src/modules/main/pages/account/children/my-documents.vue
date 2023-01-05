<template>
  <page-title class="q-mb-lg" :title="$t('account.documents')"></page-title>
  <q-intersection
    class="full-height default-shadow default-rounded bg-white full-height-intersection"
    transition="slide-up"
  >
    <div class="q-pa-lg text-weight-medium text-justify">
      {{ $t("account.my_docs.disclaimer") }}
    </div>

    <q-card class="q-mx-md q-mb-lg " flat>
      <div class="q-pa-sm q-pl-md">
        {{ $t("account.my_docs.docs") }}
      </div>
      <q-separator></q-separator>
      <div :class="$q.screen.gt.sm ? 'row' : ''">
        <div class="col-8 q-mr-sm ">
          <div class="q-pa-md row justify-between no-wrap text-weight-bold ">
            <div>{{ $t("account.my_docs.doc_type") }}</div>
            <div class="q-mr-xl">{{ $t("account.my_docs.file_name") }}</div>
            <div class="q-mr-lg q-pr-xs">
              {{ $t("account.my_docs.created_at") }}
            </div>
          </div>
          <div
            class="q-pa-md q-ml-sm row justify-between no-wrap"
            v-for="(item, i) in getUserDocuments"
            :key="i"
          >
            <div class="">{{ item.slug_doc }}</div>
            <div class="">
              <a :href="item.url" :download="item.original_file_name">{{
                item.original_file_name
              }}</a>
            </div>
            <div class="q-mx-sm">{{ getPeriod(item) }}</div>
          </div>
        </div>
        <q-separator :vertical="$q.screen.gt.sm"></q-separator>
        <div class="col-3" :class="$q.screen.gt.sm ? 'q-ml-lg' : 'q-ml-sm'">
          <div></div>
          <div class="q-px-md q-pt-md  text-weight-bold ">
            {{ $t("account.my_docs.observation") }}
          </div>
          <div
            class="  text-grey-8 q-ml-lg"
            :class="$q.screen.gt.sm ? 'q-mt-lg' : 'q-pa-sm'"
            v-for="(item, i) in getUserDocuments"
            :key="i"
          >
            {{ item.observation ? i + "º - " : "" }}{{ item.observation }}
          </div>
        </div>
      </div>
    </q-card>
  </q-intersection>
</template>

<script>
import PageTitle from "@/modules/main/components/page-title";
import { useActions, useGetters } from "vuex-composition-helpers";
import { onMounted } from "vue";
import moment from "moment";
export default {
  name: "myDocuments",

  components: {
    PageTitle,
  },

  setup() {
    const { fetchUserDocs } = useActions({
        fetchUserDocs: "account/fetchUserDocs",
      }),
      { getUserDocuments } = useGetters({
        getUserDocuments: "account/getUserDocuments",
      });

    const getPeriod = (item) => {
      return moment(item.created_at).format("DD/MM/YYYY");
    };

    onMounted(() => {
      fetchUserDocs();
    });
    return {
      fetchUserDocs,
      getUserDocuments,
      getPeriod,
    };
  },
};
</script>
