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
        <div
          class="bg-yellow-3 q-pa-md default-rounded q-mb-sm"
          v-if="isEmailValidated == false && structure.name === 'email'"
        >
          Por favor digite seu e-mail corretamente, enviaremos um código para
          validação.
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
          :counter="
            structure.name === 'email' ? undefined : !!structure.maxlength
          "
          :maxlength="structure.maxlength"
          :model-value="value"
          :label="structure.label"
          :error-message="errorMessage"
          :error="onErrorFields(structure.name, errorMessage)"
          @updated="setFields(value)"
          :success="
            (structure.name === 'email' && isEmailValidated) || undefined
          "
        >
          <template v-slot:append>
            <q-icon
              v-if="structure.name === 'password'"
              :name="
                structure.type === 'password' ? 'visibility_off' : 'visibility'
              "
              class="cursor-pointer"
              @click="togglePasswordVisibility('password')"
            />
            <q-icon
              v-if="structure.name === 'passwordConfirmation'"
              :name="
                structure.type === 'password' ? 'visibility_off' : 'visibility'
              "
              class="cursor-pointer"
              @click="togglePasswordVisibility('passwordConfirmation')"
            /><q-icon
              v-if="structure.name === 'store_name'"
              name="help"
              class="cursor-pointer"
              @click="alert = true"
            />
            <template v-if="structure.name === 'email'">
              <q-btn
                dense
                round
                icon="check"
                color="green"
                text-color="white"
                v-if="isEmailValidated == true"
              />
            </template>
          </template>
        </q-input>
        <q-btn
          v-if="
            structure.name === 'email' &&
              errorMessage == undefined &&
              typeof value == 'string' &&
              isEmailValidated == false
          "
          style="margin-top: -20px;"
          color="white"
          class="q-mb-md bg-red"
          label="Clique para validar o e-mail"
          icon="email"
          @click="openValidateEmail(value)"
          :loading="in_request_email_validate"
        />
      </Field>
      <q-checkbox v-model="opt_in" :label="$t('global.opt_in_terms')" />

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
import { createNamespacedHelpers } from "vuex-composition-helpers";
import yup from "@/shared/form-presets/yup";
import { Field, Form } from "vee-validate";
import { ref, reactive } from "vue";
import { useI18n } from "vue-i18n";

const accountNamespace = createNamespacedHelpers("account");
const authNamespace = createNamespacedHelpers("auth");

export default {
  name: "formStepThree",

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

    const {
        fetchSendChallengeExt,
        fetchResendChallengeExt,
      } = accountNamespace.useActions([
        "fetchSendChallengeExt",
        "fetchResendChallengeExt",
      ]),
      { challengeCodes, getSignUpConfig } = authNamespace.useGetters({
        challengeCodes: "getSignUpSkeletonChallengeCodes",
        getSignUpConfig: "getSignUpConfig",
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

    const fieldsDefinitions = ["email", "password", "passwordConfirmation"];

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

      root.emit("finished", { data, goTo: 4 });
    };

    const returnForm = () => root.emit("return");

    const openValidateEmail = (value, resent = false) => {
      in_request_email_validate.value = true;
      emailField.value = emailField.value ? emailField.value : value;

      emailHash.value = challengeCodes.value.find(
        (e) => e.channel == "email"
      ).hash;

      if (resent) {
        fetchResendChallengeExt({
          value,
          type: "email",
          hash: emailHash.value,
        }).finally(() => (in_request_email_validate.value = false));
      } else {
        fetchSendChallengeExt({
          value,
          type: "email",
          hash: emailHash.value,
        })
          .then(() => (validateEmail.value = true))
          .finally(() => (in_request_email_validate.value = false));
      }
    };

    const onErrorFields = (field, errorMessage) => {
      if (field == "email" && errorMessage) {
        isEmailValidated.value = false;
      }

      return !!errorMessage;
    };

    return {
      opt_in,
      schema,
      emailHash,
      in_request,
      emailField,
      validateEmail,
      initialValues,
      structureForm,
      challengeCodes,
      isEmailValidated,
      getSignUpConfig,
      in_request_email_validate,
      alert: ref(false),
      onSubmit,
      returnForm,
      onErrorFields,
      openValidateEmail,
      verified: () => {
        isEmailValidated.value = true;
        validateEmail.value = false;
      },
      togglePasswordVisibility: function(field) {
        if (structureForm[field].type === "text")
          structureForm[field].type = "password";
        else structureForm[field].type = "text";
      },
    };
  },
};
</script>
