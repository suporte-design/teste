<template>
  <q-intersection transition="slide-left">
    <Form
      class="column justify-between full-height q-mt-lg"
      :initial-values="initialValues"
      :validation-schema="schema"
      @submit="onSubmit"
    >
      <Field
        v-for="(structure, key) in structureForm"
        :key="key"
        :name="structure.name"
        v-slot="{ errorMessage, value, field }"
      >
        <q-select
          v-if="structure.type === 'select'"
          color="dark"
          v-bind="field"
          :model-value="value"
          :label="structure.label"
          :error="!!errorMessage"
          :type="structure.type"
          :counter="!!structure.maxlength"
          :maxlength="structure.maxlength"
          :error-message="errorMessage"
          :options="structure.options"
          option-label="singular_name"
        >
        </q-select>
        <q-input
          v-else
          filled
          color="dark"
          class="q-mb-sm q-mt-sm"
          bottom-slots
          v-bind="field"
          :debounce="1000"
          :model-value="value"
          :label="
            structure.name == 'store_name'
              ? getSignUpConfig.slug_placeholder.value
              : structure.label
          "
          :type="structure.type"
          :mask="structure.mask"
          :error="!!errorMessage"
          :counter="!!structure.maxlength"
          :maxlength="structure.maxlength"
          :error-message="errorMessage"
          :stack-label="structure['stack-label']"
        >
        </q-input>
        <div
          class="bg-blue-1 q-mb-md q-pa-sm default-rounded"
          v-if="
            getSignUpConfigLinkCupom.cupom_prefix ||
              getSignUpConfigLinkCupom.store_link_prefix
          "
        >
          <p
            v-if="getSignUpConfigLinkCupom.store_link_prefix"
            class="q-mb-sm q-mt-sm"
          >
            <b>- Link da loja:</b> <br /><span
              v-html="
                formatLink(
                  getSignUpConfigLinkCupom.store_link_prefix,
                  field.value
                )
              "
            />
          </p>
        </div>
      </Field>
      <!--
      <q-checkbox v-model="opt_in" :label="$t('global.opt_in_terms')" />
      -->
      <div class="q-mt-lg row">
        <!--
        <div class="col-12 col-sm-6">
          <q-btn
            flat
            outline
            class="width-100"
            @click="returnForm"
            :label="$t('login.signUp.return')"
          />
        </div>    -->
        <div class="col-12">
          <q-btn
            outline
            color="white"
            type="submit"
            :loading="in_request"
            :disable="in_request"
            class="width-100 bg-grey-10"
            :label="$t('login.signUp.next')"
          />
        </div>
      </div>
    </Form>

    <q-dialog v-model="alert">
      <q-card>
        <q-bar class="bg-dark text-white">
          <div v-html="$t('login.signUp.whats_unique_identify')" />
        </q-bar>
        <q-card-section
          class="q-pt-none bg-grey-4 q-pa-md q-ma-md default-rounded text-justify"
        >
          <span v-html="$t('forms.tips.store_name')" />
        </q-card-section>
        <q-card-actions align="right" class="q-pt-none">
          <q-btn
            flat
            :label="$t('global.close')"
            color="primary"
            v-close-popup
          />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-intersection>
</template>

<script>
import { getStructure, build, getMappedFields } from "@/shared/form-presets";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { Field, Form } from "vee-validate";
import { ref, reactive } from "vue";

const authNamespace = createNamespacedHelpers("auth");

export default {
  name: "formStepTwo",

  emits: ["finished", "return"],

  components: {
    Field,
    Form,
  },

  props: {
    typePerson: {
      require: true,
      type: Array,
    },
    slugReadyOnly: {
      required: true,
      type: Boolean,
    },
  },

  setup(props, root) {
    const in_request = ref(false);
    // opt_in = ref(true);

    const fieldsDefinitions = [
      ...(props.slugReadyOnly ? [] : ["store_name"]),
      /*
      "email",
      "password",
      */
    ];

    const formatLink = (prefix, slug) => {
      return prefix.replace("{tobereplaced}", slug ? `<b>${slug}</b>` : "");
    };

    const formatCupom = (prefix, slug) => {
      return `${prefix}-<b>${slug ? slug.toUpperCase() : ""}</b>`;
    };

    const structureForm = reactive(getStructure(fieldsDefinitions));

    if (structureForm.type_as)
      structureForm.type_as.options = [...props.typePerson];

    const schema = build(getMappedFields(fieldsDefinitions));

    const localInitialValues = localStorage.getItem("signUpStepTwo");

    let initialValues = localInitialValues
      ? JSON.parse(localInitialValues)
      : {};

    const onSubmit = (data) => {
      in_request.value = true;
      // data.opt_in = opt_in.value == true ? 1 : 0;
      localStorage.setItem("signUpStepTwo", JSON.stringify(data));

      root.emit("finished", { data, goTo: 3 });
    };

    const returnForm = () => root.emit("return");

    const {
      getSignUpConfig,
      getSignUpConfigLinkCupom,
    } = authNamespace.useGetters({
      getSignUpConfig: "getSignUpConfig",
      getSignUpConfigLinkCupom: "getSignUpConfigLinkCupom",
    });

    return {
      // opt_in,
      schema,
      in_request,
      initialValues,
      structureForm,
      alert: ref(false),

      getSignUpConfig,
      getSignUpConfigLinkCupom,

      formatCupom,
      formatLink,
      onSubmit,
      returnForm,
      passwordIconClick: function() {
        if (structureForm.password.type === "text")
          structureForm.password.type = "password";
        else structureForm.password.type = "text";
      },
    };
  },
};
</script>
