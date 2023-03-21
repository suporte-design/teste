<template>
  <div class="default-shadow default-rounded bg-white">
    <div class="column items-center q-pa-sm">
      <div class="q-mt-lg column items-center">
        <avatar class="q-mb-sm" size="150px" />
        <upload-photo />
      </div>
      <div>
        <q-list bordered class="list" v-if="!in_request">
          <q-item-label header class="text-weight-medium">Ações</q-item-label>
          <template
            v-for="(item, i) in getPersonalInfosMenus(
              getExternalKey(params) != 'NONE',
              !slugReadyOnly,
              verifyDocMenu(params)
            )"
            :key="i"
          >
            <q-separator spaced inset="item" v-if="item.condition()" />
            <q-item clickable :to="item.redirect" v-if="item.condition()">
              <q-item-section avatar>
                <q-icon color="indigo-9" :name="item.icon" />
              </q-item-section>
              <q-item-section>
                <q-item-label :class="item.titleColor">{{
                  item.title
                }}</q-item-label>
                <q-item-label
                  caption
                  class="text-justify"
                  v-if="item.desc.length"
                  style="max-width: 200px"
                >
                  {{ item.desc }}
                </q-item-label>
              </q-item-section>
              <q-item-section side>
                <q-item-label caption>{{ item.caption }}</q-item-label>
              </q-item-section>
            </q-item>
          </template>
        </q-list>
        <q-list bordered class="list" v-else>
          <list-skeleton />
        </q-list>
      </div>
    </div>
  </div>
</template>

<script>
import listSkeleton from "./skeletons/listSkeleton.vue";
import UploadPhoto from "@/modules/main/pages/account/components/uploadPhoto";
import { useGetters, useActions } from "vuex-composition-helpers";
import Avatar from "@/modules/main/components/avatar";
import { getPersonalInfosMenus } from "./setup";
import { onMounted, ref } from "vue";

export default {
  name: "ProfileInfo",

  components: { UploadPhoto, Avatar, listSkeleton },

  setup() {
    const in_request = ref(false);

    const { params, slugReadyOnly } = useGetters({
        params: "account/getParams",
        slugReadyOnly: "partner/getSlugIsReadyOnly",
      }),
      { fetchParametersByKeys } = useActions({
        fetchParametersByKeys: "account/fetchParametersByKeys",
      });

    const getExternalKey = (obj) => {
        if (obj.payment_method) return obj.payment_method.value;
      },
      verifyDocMenu = (obj) => {
        if (obj.allow_child_doc_upload)
          return obj.allow_child_doc_upload.value ? true : false;
      };

    onMounted(async () => {
      in_request.value = true;
      await fetchParametersByKeys({
        keys: ["payment_method", "allow_child_doc_upload"],
      }).finally(() => (in_request.value = false));
    });

    return {
      in_request,
      slugReadyOnly,
      params,
      getExternalKey,
      verifyDocMenu,
      getPersonalInfosMenus,
    };
  },
};
</script>

<style scoped>
.list {
  width: 470px;
}

@media screen and (max-width: 856px) {
  .list {
    width: 100%;
  }
}
</style>
