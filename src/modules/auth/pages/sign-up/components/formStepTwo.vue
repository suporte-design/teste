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
            </template>
          </q-input>
        </Field>
        <q-checkbox v-model="opt_in" :label="$t('global.opt_in_terms')" />
      </q-card-section>

      <q-btn
        color="grey"
        outline
        class="width-100 bg-grey-10 q-mt-lg q-pa-sm q-pr-lg q-pl-lg"
        type="submit"
        :label="$t('global.register')"
        :loading="in_request"
        :disable="in_request"
      />
    </Form>
  </q-intersection>
</template>
<script>
import { ref, reactive } from "vue";
import { Field, Form } from "vee-validate";
import { getStructure, build, getMappedFields } from "@/shared/form-presets";

export default {
  emits: ["finished"],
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
  components: {
    Field,
    Form,
  },
  setup(props, root) {
    const in_request = ref(false),
      opt_in = ref(true);

    const fieldsDefinitions = [
      "instagram",
      ...(props.typePerson.length > 0 ? ["type_as"] : []),
      ...(props.slugReadyOnly ? [] : ["store_name"]),
      "password",
    ];

    const structureForm = reactive(getStructure(fieldsDefinitions));

    if (structureForm.type_as) {
      structureForm.type_as.options = [...props.typePerson];
    }

    const schema = build(getMappedFields(fieldsDefinitions));

    let initialValues = {};

    function onSubmit(values) {
      in_request.value = true;
      console.log(opt_in.value);
      values.opt_in = opt_in.value == true ? 1 : 0;
      root.emit("finished", values);
    }

    return {
      opt_in,
      in_request,
      schema,
      initialValues,
      structureForm,
      onSubmit,
      passwordIconClick: function() {
        if (structureForm.password.type === "text") {
          structureForm.password.type = "password";
        } else {
          structureForm.password.type = "text";
        }
      },
    };
  },
};
</script>
