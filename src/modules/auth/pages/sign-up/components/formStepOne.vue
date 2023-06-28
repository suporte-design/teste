<template>
  <div v-if="show_form">
    <Form
      v-if="formInReset === false"
      class="column justify-between full-height"
      :initial-values="Object.assign({}, initialValues)"
      :validation-schema="schema"
      @submit="onSubmit"
    >
      <q-card-section class="bg-grey-11 default-rounded q-mt-lg full-height">
        <div class="row justify-around" v-show="typePerson.length === 2">
          <q-radio
            @update:model-value="onChangedTypePerson"
            v-model="personType"
            color="dark"
            val="pf"
            :label="$t('login.signUp.physical')"
          />
          <q-radio
            @update:model-value="onChangedTypePerson"
            v-model="personType"
            color="dark"
            val="pj"
            :label="$t('login.signUp.juridic')"
          />
        </div>
        <Field
          v-for="(structure, key) in structureForm"
          :key="key"
          :name="structure.name"
          v-slot="{ errorMessage, value, field }"
        >
          <q-input
            dense
            color="dark"
            class="q-mb-sm"
            bottom-slots
            :debounce="1000"
            :stack-label="structure['stack-label']"
            v-bind="field"
            :type="structure.type"
            :mask="structure.mask"
            :counter="!!structure.maxlength"
            :maxlength="structure.maxlength"
            :model-value="value"
            :label="structure.label"
            :error-message="errorMessage"
            :error="!!errorMessage"
            @keyup="keepValue(structure.name, $event)"
            :prefix="structure.name.includes('instagram') ? '@' : undefined"
          />
          <q-item
            class="q-ma-none q-pa-none"
            v-if="canShowLoginRoute(field.name, errorMessage)"
            :to="{ name: 'login', query: { email: value } }"
          >
            <q-item-label class="q-mt-xs text-weight-bold text-blue-11">
              <small class="cursor-pointer">
                {{ $t("login.signUp.would_like_to_access") }}
              </small>
            </q-item-label>
          </q-item>
        </Field>
      </q-card-section>
      <q-btn
        outline
        color="white"
        type="submit"
        :loading="in_request"
        :disable="in_request"
        :label="$t('login.signUp.next')"
        class="width-100 bg-grey-10 q-mt-lg q-pa-sm q-pr-lg q-pl-lg"
      />
    </Form>
  </div>
</template>

<script>
import {
  labels,
  build,
  getStructure,
  getMappedFields,
} from "@/shared/form-presets";
import { signUpStepOneConfig, getInitialValues } from "./setup";
import { useRoute, useRouter } from "vue-router";
import { ref, nextTick, onMounted } from "vue";
import { baseURL } from "@/shared/http/api";
import { Field, Form } from "vee-validate";
import axios from "axios";

export default {
  name: "formStepOne",

  components: {
    Field,
    Form,
  },

  props: {
    typePerson: {
      type: Array,
      required: true,
    },
  },

  emits: ["finished", "changedPersonType"],

  setup(props, { emit }) {
    const formInReset = ref(false),
      in_request = ref(false),
      show_form = ref(false),
      schema = ref(null),
      router = useRouter(),
      route = useRoute();

    const structureForm = ref(null),
      isSocialNetworkRequired = ref("0"),
      personType = ref(props.typePerson[0].toLowerCase()),
      initialValues = ref(getInitialValues(route.query.name));

    const buildFormSetup = (type) => {
      const fieldsDefinitions = signUpStepOneConfig(
        type,
        isSocialNetworkRequired.value
      );

      structureForm.value = getStructure(fieldsDefinitions);

      if (type === "pj")
        structureForm.value.name_default_contact.label =
          labels.name_default_contact;
      else structureForm.value.complete_name.label = labels.complete_name;

      schema.value = build(getMappedFields(fieldsDefinitions));
      nextTick(() => (formInReset.value = false));
    };

    const onChangedTypePerson = (newValue) => {
      formInReset.value = true;
      emit("changedPersonType", newValue);
      nextTick(() => buildFormSetup(newValue));
    };

    const keepValue = (name, event) => {
      const newInitialValues = Object.assign({}, initialValues.value);
      newInitialValues[name] = event.target.value;
      initialValues.value = newInitialValues;
    };

    const verifySocialLogin = () => {
      axios
        .get(
          `${baseURL}/api/v1/parameters/p/${route.params.slug}/is_social_network_required`
        )
        .then(({ data }) => {
          show_form.value = true;
          isSocialNetworkRequired.value = data.value;
          buildFormSetup(personType.value);
        })
        .catch(() => router.push({ name: "login" }));
    };

    const onSubmit = (values) => {
      if (isSocialNetworkRequired.value == 1) {
        values.instagram = values.instagram_req;
        delete values.instagram_req;
      }

      in_request.value = true;
      let data = {
        ...values,
        type_person: personType.value,
        facebook_id: route.query.id || null,
      };
      console.log(data);
      emit("finished", data);
    };

    onMounted(() => verifySocialLogin());

    return {
      schema,
      show_form,
      in_request,
      personType,
      formInReset,
      initialValues,
      structureForm,
      onSubmit,
      keepValue,
      onChangedTypePerson,
      canShowLoginRoute(fieldName, msgError) {
        return fieldName === "email" && msgError && msgError.includes("base");
      },
    };
  },
};
</script>
