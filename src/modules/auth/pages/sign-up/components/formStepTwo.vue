<template>
  <q-intersection transition="slide-left">
    <Form
      class="column justify-between full-height"
      :initial-values="initialValues"
      :validation-schema="schema"
      @submit="onSubmit"
    >
      <q-card-section class="bg-grey-11 default-rounded q-mt-lg full-height">
        <Field
          v-if="sign_up_skeleton.id_validation"
          :name="sign_up_skeleton.id_validation.field"
          v-slot="{ value, field, errorMessage }"
        >
          <q-input
            color="dark"
            class="q-mb-sm"
            bottom-slots
            dense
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
          />
        </Field>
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
            color="dark"
            class="q-mb-sm"
            bottom-slots
            dense
            :stack-label="structure['stack-label']"
            v-bind="field"
            :debounce="1000"
            :type="structure.type"
            :mask="structure.mask"
            :counter="!!structure.maxlength"
            :maxlength="structure.maxlength"
            :model-value="value"
            :label="structure.label"
            :error-message="errorMessage"
            :error="!!errorMessage"
            @updated="setFields(value)"
          >
            <template v-slot:append>
              <q-icon
                v-if="structure.name === 'password'"
                :name="
                  structure.type === 'password'
                    ? 'visibility_off'
                    : 'visibility'
                "
                class="cursor-pointer"
                @click="passwordIconClick"
              /><q-icon
                v-if="structure.name === 'store_name'"
                name="help"
                class="cursor-pointer"
                @click="alert = true"
              />
            </template>
            <template
              v-slot:after
              v-if="$q.screen.width > 800 && structure.name === 'email'"
            >
              <q-btn
                dense
                label="Verificar"
                class="bg-black text-white"
                :loading="in_request_email_validate"
                @click="openValidateEmail(value)"
                :disable="
                  errorMessage == undefined && typeof value == 'string'
                    ? false
                    : true
                "
                v-if="isEmailValidated == false"
              />
              <q-btn
                dense
                round
                icon="check"
                color="green"
                text-color="white"
                v-else
              />
            </template>
          </q-input>
        </Field>
        <q-checkbox v-model="opt_in" :label="$t('global.opt_in_terms')" />
      </q-card-section>

      <div class="bg-yellow-3 q-pa-sm default-rounded q-mt-sm">
        Para finalizar o cadastro, você precisa antes <b>verificar</b> seu
        e-mail.
      </div>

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
            :loading="in_request"
            :disable="in_request || !isEmailValidated"
            class="width-100 bg-grey-10"
            :label="$t('global.register')"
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

    <ValidateEmailExt
      v-model="validateEmail"
      :email="emailField"
      :hash="emailHash"
      @resend="openValidateEmail('', true)"
      @verify="verified()"
    />
  </q-intersection>
</template>

<script>
import ValidateEmailExt from "@/modules/main/pages/account/children/verification-components/ValidateEmailExt.vue";
import { getStructure, build, getMappedFields } from "@/shared/form-presets";
import { Field, Form } from "vee-validate";
import { ref, reactive } from "vue";

import { createNamespacedHelpers } from "vuex-composition-helpers";
const accountNamespace = createNamespacedHelpers("account");
const authNamespace = createNamespacedHelpers("auth");

import yup from "@/shared/form-presets/yup";
import { useI18n } from "vue-i18n";

export default {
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
    ValidateEmailExt,
  },

  setup(props, root) {
    const { t } = useI18n();

    const in_request = ref(false),
      in_request_email_validate = ref(false),
      opt_in = ref(true),
      emailField = ref(""),
      emailHash = ref(""),
      validateEmail = ref(false),
      isEmailValidated = ref(false);

    const { fetchSendChallengeExt } = accountNamespace.useActions([
        "fetchSendChallengeExt",
      ]),
      { challengeCodes } = authNamespace.useGetters({
        challengeCodes: "getSignUpSkeletonChallengeCodes",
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
      "email",
      "password",
      "passwordConfirmation",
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
      in_request.value = true;
      data.opt_in = opt_in.value == true ? 1 : 0;
      localStorage.setItem("signUpStepTwo", JSON.stringify(data));

      root.emit("finished", { data, goTo: 3 });
    };

    const returnForm = () => root.emit("return");

    const openValidateEmail = (value, resent = false) => {
      in_request_email_validate.value = true;
      emailField.value = emailField.value ? emailField.value : value;
      emailHash.value = challengeCodes.value.find(
        (e) => e.channel == "email"
      ).hash;
      fetchSendChallengeExt({
        value,
        type: "email",
        hash: emailHash.value,
      })
        .then(() => (resent == false ? (validateEmail.value = true) : null))
        .finally(() => (in_request_email_validate.value = false));
    };

    return {
      opt_in,
      schema,
      in_request,
      emailField,
      emailHash,
      validateEmail,
      isEmailValidated,
      initialValues,
      structureForm,
      challengeCodes,
      in_request_email_validate,
      onSubmit,
      openValidateEmail,
      returnForm,
      alert: ref(false),
      passwordIconClick: function() {
        if (structureForm.password.type === "text")
          structureForm.password.type = "password";
        else structureForm.password.type = "text";
      },

      verified: () => {
        isEmailValidated.value = true;
        validateEmail.value = false;
      },
    };
  },
};
</script>
