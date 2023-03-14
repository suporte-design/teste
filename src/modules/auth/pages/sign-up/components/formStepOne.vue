<template>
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
          color="dark"
          class="q-mb-sm"
          bottom-slots
          dense
          :stack-label="structure['stack-label']"
          v-bind="field"
          :type="structure.type"
          :mask="structure.mask"
          :debounce="1000"
          :counter="!!structure.maxlength"
          :maxlength="structure.maxlength"
          :model-value="value"
          :label="structure.label"
          :error-message="errorMessage"
          :error="!!errorMessage"
          @keyup="keepValue(structure.name, $event)"
        >
        </q-input>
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
      color="white"
      outline
      class="width-100 bg-grey-10 q-mt-lg q-pa-sm q-pr-lg q-pl-lg"
      type="submit"
      :label="$t('login.signUp.next')"
      :loading="in_request"
      :disable="in_request"
    />
  </Form>
</template>

<script>
import {
  labels,
  build,
  getStructure,
  getMappedFields,
} from "@/shared/form-presets";
import { ref, nextTick, onMounted } from "vue";
import { signUpStepOneConfig } from "./setup";
// import { baseURL } from "@/shared/http/api";
import { Field, Form } from "vee-validate";
import { useRoute } from "vue-router";
//import { axios } from "axios";

export default {
  emits: ["finished", "changedPersonType"],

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

  setup(props, root) {
    const formInReset = ref(false),
      in_request = ref(false),
      personType = ref(props.typePerson[0].toLowerCase()),
      structureForm = ref(null),
      schema = ref(null),
      route = useRoute();

    const buildFormSetup = (type) => {
      const fieldsDefinitions = signUpStepOneConfig(type);

      structureForm.value = getStructure(fieldsDefinitions);
      if (type === "pj")
        structureForm.value.name_default_contact.label =
          labels.name_default_contact;
      else structureForm.value.complete_name.label = labels.complete_name;

      schema.value = build(getMappedFields(fieldsDefinitions));
      nextTick(() => (formInReset.value = false));
    };

    buildFormSetup(personType.value);

    const onChangedTypePerson = (newValue) => {
      formInReset.value = true;
      root.emit("changedPersonType", newValue);
      nextTick(() => buildFormSetup(newValue));
    };

    const initialValues = ref({
      fantasy_name: "",
      document_cpf: "",
      document_pj: "",
      document_cpf_contact: "",
      name_default_contact: route.query.name || "",
      complete_name: route.query.name || "",
      phone: "",
    });

    /*
    const verifySocialLogin = () => {
      axios.get(
          `${baseURL}/api/v1/parameters/p/${route.params.slug}/login_with_social_networks`
        )
        .then((res) => {
          console.log(res.data);
        });
    };
    */

    const keepValue = (name, event) => {
        const newInitialValues = Object.assign({}, initialValues.value);
        newInitialValues[name] = event.target.value;
        initialValues.value = newInitialValues;
      },
      onSubmit = (values) => {
        in_request.value = true;
        let data = {
          ...values,
          type_person: personType.value,
          facebook_id: route.query.id || null,
        };
        root.emit("finished", data);
      };

    onMounted(() => {
      // verifySocialLogin("social_networks");
    });

    return {
      schema,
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
