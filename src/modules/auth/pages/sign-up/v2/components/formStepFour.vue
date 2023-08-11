<template>
  <q-intersection transition="slide-left">
    <div class="text-h6 text-center">
      {{ $t("forms.tips.we_want_to_know_more_about_you") }}
    </div>

    <q-form @submit="onSubmit()" greedy>
      <q-card-section class="default-rounded q-mt-sm full-height">
        <div
          class="text-weight-bold"
          v-html="$t('forms.tips.select_categories')"
        />
        <div
          class="text-grey text-italic"
          v-html="$t('forms.tips.select_categories_tip')"
        />
        <q-select
          filled
          multiple
          use-chips
          class="q-mt-sm"
          @filter="filterFn"
          input-debounce="0"
          @new-value="createValue"
          v-model="modelAddUnique"
          :options="partnerCategories"
          :rules="
            ([(val) => val.length || $t('forms.validation.required')],
            [(val) => val.length <= 5 || $t('forms.validation.only_5')])
          "
          options-selected-class="bg-grey-8 text-white"
        />
      </q-card-section>

      <q-card-section class="default-rounded full-height">
        <div
          class="text-weight-bold"
          v-html="$t('forms.tips.whats_ur_main_social_network')"
        />
        <div
          class="text-grey text-italic"
          v-html="$t('forms.tips.case_site')"
        />

        <q-select
          filled
          class="q-mt-sm"
          :options="networks"
          v-model="socialNetwork"
          :label="$t('forms.tips.select_network')"
          :rules="[(val) => !!val || $t('forms.validation.required')]"
        />
        <q-input
          filled
          type="link"
          class="q-mt-sm"
          v-model="socialNetworkLink"
          :label="$t($t('forms.tips.network_link'))"
          :prefix="getNetworksMask(socialNetwork)"
          :rules="
            ([(val) => !!val || $t('forms.validation.required')],
            [
              (val) =>
                verifyIfIsLink(val) ||
                $t('forms.validation.is_not_link', { length: 5 }),
            ])
          "
        />
        <q-btn
          outline
          type="submit"
          color="white"
          :label="$t('global.register')"
          class="width-100 bg-grey-10 q-mt-sm q-pa-sm q-pr-lg q-pl-lg"
        />
      </q-card-section>
    </q-form>
  </q-intersection>
</template>

<script>
import { verifyIfIsLink, getNetworksMask } from "./setup";
import { ref } from "vue";

export default {
  name: "formStepFour",

  emits: ["finished"],

  props: {
    categories: {
      require: true,
      type: Array,
    },
    networks: {
      require: true,
      type: Array,
    },
  },

  setup(props, root) {
    const socialNetwork = ref(null),
      socialNetworkLink = ref(""),
      modelAddUnique = ref([]);

    const partnerCategories = ref(
      props.categories.map((item) => item.description)
    );

    const filterFn = (val, update) => {
      update(() => {
        if (val === "") {
          return;
        } else {
          const needle = val.toLowerCase();
          modelAddUnique.value = partnerCategories.value.filter(
            (v) => v.toLowerCase().indexOf(needle) > -1
          );
        }
      });
    };

    const getIdsByCategoriesDesc = (categories) => {
      let ids = [];

      categories.forEach((category) => {
        const categoryFound = props.categories.find(
          (item) => item.description === category
        );
        if (categoryFound) ids.push(categoryFound.id);
      });

      return ids;
    };

    const onSubmit = () => {
      root.emit("finished", {
        data: {
          main_network: {
            network: socialNetwork.value.value,
            content: socialNetworkLink.value,
          },
          categories: getIdsByCategoriesDesc(modelAddUnique.value),
        },
        goTo: 5,
      });
    };

    return {
      socialNetwork,
      socialNetworkLink,
      modelAddUnique,
      partnerCategories,
      onSubmit,
      filterFn,
      verifyIfIsLink,
      getNetworksMask,
      getIdsByCategoriesDesc,
      createValue: () => {
        return;
      },
    };
  },
};
</script>
