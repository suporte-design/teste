<template>
  <q-intersection transition="slide-left">
    <Form
      class="column justify-between full-height q-mt-lg"
      :initial-values="initialValues"
      :validation-schema="schema"
      @submit="onSubmit"
    >
      <q-card-section
        class="q-pt-none bg-grey-4 q-pa-md q-mb-md default-rounded text-justify"
      >
        <span v-html="getSignUpConfig.message_link.value || ''" />
      </q-card-section>
      <Field
        v-for="(structure, key) in structureForm"
        :key="key"
        :name="structure.name"
        v-slot="{ errorMessage, value, field }"
      >
        <div
          class="bg-grey-4 q-mb-md q-pa-sm default-rounded"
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

          <p
            v-if="getSignUpConfigLinkCupom.cupom_prefix"
            class="q-mb-sm q-mt-sm"
          >
            <b>- Cupom:</b> <br /><span
              v-html="
                formatCupom(getSignUpConfigLinkCupom.cupom_prefix, field.value)
              "
            />
          </p>
        </div>
        <q-select
          v-if="structure.type === 'select'"
          color="dark"
          v-bind="field"
          :type="structure.type"
          :counter="!!structure.maxlength"
          :maxlength="structure.maxlength"
          :model-value="value"
          :label="structure.label"
          :error-message="errorMessage"
          :error="!!errorMessage"
          :options="structure.options"
          option-label="singular_name"
        >
        </q-select>
        <q-input
          v-else
          filled
          color="dark"
          class="q-mb-md"
          bottom-slots
          :stack-label="structure['stack-label']"
          v-bind="field"
          :debounce="1000"
          :type="structure.type"
          :mask="structure.mask"
          :counter="!!structure.maxlength"
          :maxlength="structure.maxlength"
          :model-value="value"
          :label="
            structure.name == 'store_name'
              ? getSignUpConfig.slug_placeholder.value
              : structure.label
          "
          :error-message="errorMessage"
          :error="!!errorMessage"
          @updated="setFields(value)"
        />
      </Field>

      <Field
        v-if="sign_up_skeleton.id_validation"
        :name="sign_up_skeleton.id_validation.field"
        v-slot="{ value, field, errorMessage }"
      >
        <q-input
          color="dark"
          class="q-mb-sm"
          bottom-slots
          filled
          :counter="true"
          :maxlength="11"
          :debounce="1000"
          :label="sign_up_skeleton.id_validation.label"
          :mask="sign_up_skeleton.id_validation.mask"
          :placeholder="sign_up_skeleton.id_validation.placeHolder"
          v-bind="field"
          :model-value="value"
          :error-message="errorMessage"
          :error="!!errorMessage"
          :rules="(val) => val || createError('error')"
        >
          <template v-slot:append>
            <q-btn
              flat
              icon="help"
              v-if="dataHelper.helper"
              v-model="dataHelper.helper"
              class="q-ma-none q-pa-none "
              color="red"
              @click="help = true"
            ></q-btn></template
        ></q-input>
      </Field>

      <div class="q-mt-lg row">
        <div class="col-12 col-sm-6">
          <q-btn
            flat
            outline
            class="width-100"
            @click="returnForm"
            :label="$t('login.signUp.return')"
          />
        </div>
        <div class="col-12 col-sm-6">
          <q-btn
            outline
            color="white"
            type="submit"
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
    <q-dialog v-model="help">
      <q-card>
        <q-bar class="bg-dark text-white">
          <div>{{ sign_up_skeleton.id_validation.label }}</div>
        </q-bar>
        <q-card-section
          class="q-pt-none bg-grey-4 q-pa-md q-ma-md default-rounded text-justify"
        >
          {{ dataHelper.helper }}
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
import { dataHelper } from "@/shared/helpers/dataHelper";
import yup from "@/shared/form-presets/yup";
import { Field, Form } from "vee-validate";
import { ref, reactive } from "vue";
import { useI18n } from "vue-i18n";

const authNamespace = createNamespacedHelpers("auth");

export default {
  name: "formStepTwo",

  emits: ["finished", "return"],

  props: {
    typePerson: {
      require: true,
      type: Array,
    },
    slugReadyOnly: {
      required: true,
      type: Boolean,
    },
    sign_up_skeleton: {
      required: false,
      type: Object,
    },
  },

  components: {
    Field,
    Form,
  },

  setup(props, root) {
    const { t } = useI18n();

    const formatLink = (prefix, slug) => {
      return prefix.replace("{tobereplaced}", slug ? `<b>${slug}</b>` : "");
    };

    const formatCupom = (prefix, slug) => {
      return `${prefix}-<b>${slug ? slug.toUpperCase() : ""}</b>`;
    };

    const {
      getSignUpConfig,
      getSignUpConfigLinkCupom,
    } = authNamespace.useGetters({
      getSignUpConfig: "getSignUpConfig",
      getSignUpConfigLinkCupom: "getSignUpConfigLinkCupom",
    });

    let extraFields = {};

    if (props.sign_up_skeleton.id_validation) {
      extraFields[props.sign_up_skeleton.id_validation.field] = yup
        .string()
        .testIdExterno()
        .required(
          t("forms.validation.required", {
            label: props.sign_up_skeleton.id_validation.label,
          })
        );
    }

    const fieldsDefinitions = [
      ...(props.sign_up_skeleton.id_validation ? ["idExterno"] : []),
      ...(props.slugReadyOnly ? [] : ["store_name"]),
    ];
    const structureForm = reactive(getStructure(fieldsDefinitions));

    if (structureForm.type_as)
      structureForm.type_as.options = [...props.typePerson];

    let allFields = Object.assign(
      extraFields,
      getMappedFields(fieldsDefinitions)
    );
    const schema = build(allFields);
    const localInitialValues = localStorage.getItem("signUpStepTwo");

    let initialValues = localInitialValues
      ? JSON.parse(localInitialValues)
      : {};

    const onSubmit = (data) => {
      localStorage.setItem("signUpStepTwo", JSON.stringify(data));
      root.emit("finished", { data, goTo: 3 });
    };

    const returnForm = () => root.emit("return");

    return {
      help: ref(false),
      alert: ref(false),

      schema,
      dataHelper,
      initialValues,
      structureForm,
      getSignUpConfig,
      getSignUpConfigLinkCupom,

      onSubmit,
      returnForm,
      formatLink,
      formatCupom,
    };
  },
};
</script>
