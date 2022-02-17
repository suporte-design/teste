<template>
  <Form ref="form_ref"
      class="q-gutter-md q-mt-lg"
      :initial-values="Object.assign({},initialValues) /*Assign object to do not reactive dom object*/"
      :validation-schema="schema"
      @submit="onSubmit"
  >
    <q-select @update:model-value="buildSchema"
              color="indigo-11"
              v-model="pix_selected"
              :options="pix_types" label="Tipo de Chave">
      <template v-slot:prepend>
        <q-icon name="vpn_key" />
      </template>
    </q-select>
    <q-card-section class="justify-between form-inputs-content">
      <Field
          v-for="(structure, key) in structureForm"
          :key="key"
          :name="structure.name"
          v-slot="{ errorMessage, value, field }">
        <q-input
            style="min-width: 100%"
            class="q-mb-sm"
            filled
            :dense="$q.platform.is.mobile"
            bottom-slots
            clearable
            :stack-label="structure['stack-label']"
            v-bind="field"
            :type="structure.type"
            :mask="structure.mask"
            :debounce="structure.debounce || null"
            :disable="structure.name !== pix_selected.value"
            v-show="structure.name === pix_selected.value"
            :counter="!!structure.maxlength"
            :maxlength="structure.maxlength"
            :model-value="value"
            :label="structure.label"
            :error-message="errorMessage"
            :error="!!errorMessage">
          <template v-slot:before><q-icon :name="structure.icon" /></template>
        </q-input>
      </Field>
    </q-card-section>
    <q-card-section class="row q-mt-none q-pt-none">
      <q-btn color="grey"
             outline class="full-width bg-grey-10 q-mt-sm q-pa-sm q-pr-lg q-pl-lg"
             type="submit"
             :label="$t('login.recover.submit')"
             :loading="in_request"
             :disable="in_request"
      />
    </q-card-section>
  </Form>
</template>
<script>
import {ref, reactive, nextTick} from "vue"
import { Field, Form } from "vee-validate";
import {
  labels,
  getStructure,
  build,
  getMappedFields,
  getFormValuesChanged
} from "@/shared/form-presets"
import {createNamespacedHelpers} from "vuex-composition-helpers";
import {notifyError, notifySuccess} from "@/shared/helpers/notify";
const { useActions } = createNamespacedHelpers('account')
export default {
  components: {
    Field,
    Form
  },
  setup (){

    const in_request = ref(false)
    const schema = ref(false)
    const form_in_request = ref(true)
    const form_ref = ref()
    const pix_types = [
      {
        label: 'Email',
        value: 'email',
      },
      {
        label: 'CPF',
        value: 'document_cpf_no_required',
      },
      {
        label: 'Numero do Celular',
        value: 'phone',
      }
    ]
    const pix_selected = ref(pix_types[0])


    const fieldsDefinitions = {
      email: 'email',
      document_cpf_no_required: 'pf_cpf',
      phone: 'fone',
    }

    const structureForm = reactive(getStructure(Object.keys(fieldsDefinitions)))



    function buildSchema(selected){
      schema.value = build(
          getMappedFields([selected.value])
      )
      nextTick( () => form_ref.value.$forceUpdate() )
    }

    buildSchema(pix_selected.value)

    let initialValues =  {};

    const { updateUserPartnerPix } = useActions(['updateUserPartnerPix'])

    function onSubmit(values){
      let payload = getFormValuesChanged(fieldsDefinitions, initialValues, values )

      if(Object.keys(payload).length > 0){
        in_request.value = true

        updateUserPartnerPix(Object.assign({}, payload))
            .then(() => {
              initialValues = values
              notifySuccess('actions.bank_account_changed_success')
            })
            .catch(({errors}) => {
              notifyError('actions.bank_account_on_changed_error')
              if(errors){
                Object.values(errors).forEach( notifyError )
              }
            })
            .finally( () => in_request.value = false )
      } else{
        notifySuccess('actions.bank_account_changed_success')
      }
    }

    return {
      form_in_request,
      in_request,
      form_ref,
      labels,
      schema,
      initialValues,
      structureForm,
      onSubmit,
      buildSchema,
      pix_types,
      pix_selected,
    };
  }
}
</script>
