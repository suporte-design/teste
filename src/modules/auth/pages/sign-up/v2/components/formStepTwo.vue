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
            dense
            color="dark"
            class="q-mb-sm"
            bottom-slots
            v-bind="field"
            :debounce="1000"
            :model-value="value"
            :label="structure.label"
            :type="structure.type"
            :mask="structure.mask"
            :error="!!errorMessage"
            :counter="!!structure.maxlength"
            :maxlength="structure.maxlength"
            :error-message="errorMessage"
            :stack-label="structure['stack-label']"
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
              />
              <q-icon
                v-if="structure.name === 'store_name'"
                name="help"
                class="cursor-pointer"
                @click="alert = true"
              />
            </template>
          </q-input>
        </Field>
        <q-checkbox v-model="opt_in" :label="$t('global.opt_in_terms')" />
      </q-card-section>

      <q-btn
        outline
        color="white"
        type="submit"
        :loading="in_request"
        :disable="in_request"
        :label="$t('global.register')"
        class="width-100 bg-grey-10 q-mt-lg q-pa-sm q-pr-lg q-pl-lg"
      />
    </Form>

    <q-dialog v-model="alert">
      <q-card>
        <q-card-section
          class="q-pt-none bg-grey-4 q-pa-md q-ma-md default-rounded text-justify"
        >
          Seu identificador será utilizado para trackear (mensurar) os impactos
          da suas ações (vendas, cliques, visitantes).<br />
          Escolha uma palavra que identifique sua empresa ou você. <br />Essa
          palavra irá compor o link que você vai divulgar. Exemplo:
          www.lojaparceira.com.br/<b>anamaria</b>
        </q-card-section>
        <q-card-actions align="right" class="q-pt-none">
          <q-btn flat label="OK" color="primary" v-close-popup />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-intersection>
</template>

<script>
import { getStructure, build, getMappedFields } from "@/shared/form-presets";
import { Field, Form } from "vee-validate";
import { ref, reactive } from "vue";

export default {
  name: "formStepTwo",

  emits: ["finished"],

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
    const in_request = ref(false),
      opt_in = ref(true);

    const fieldsDefinitions = [
      ...(props.slugReadyOnly ? [] : ["store_name"]),
      "email",
      "password",
    ];

    const structureForm = reactive(getStructure(fieldsDefinitions));

    if (structureForm.type_as)
      structureForm.type_as.options = [...props.typePerson];

    const schema = build(getMappedFields(fieldsDefinitions));

    let initialValues = {};

    const onSubmit = (data) => {
      in_request.value = true;

      data.opt_in = opt_in.value == true ? 1 : 0;
      root.emit("finished", { data, goTo: 3 });
    };

    return {
      opt_in,
      schema,
      in_request,
      initialValues,
      structureForm,
      alert: ref(false),
      onSubmit,
      passwordIconClick: function() {
        if (structureForm.password.type === "text")
          structureForm.password.type = "password";
        else structureForm.password.type = "text";
      },
    };
  },
};
</script>
