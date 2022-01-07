<template>
  <page-title class="q-mb-lg" :title="$t('account.bank_account')" />
  <q-intersection
      class="full-height default-shadow default-rounded bg-white full-height-intersection"
      transition="slide-up">
    <Form v-if="! form_in_request"
        class="q-gutter-md q-mt-lg"
        :initial-values="initialValues"
        :validation-schema="schema"
        @submit="onSubmit"
    >
      <q-card-section class="row form-inputs-content justify-between">
        <div v-for="(structure, key) in structureForm"
             :key="key"
             class="full-width row no-wrap">
          <Field v-if="onResetCheck(structure)"
              :name="structure.name"
              v-slot="{ errorMessage, value, field }">
            <q-select
                v-if="structure.type === 'select'"
                style="width: 100%"
                outlined
                filled
                clearable
                bottom-slots
                use-input
                v-bind="field"
                :class="{'has-selected': !!value}"
                :dense="$q.platform.is.mobile"
                :model-value="value"
                :label="structure.label"
                :error-message="errorMessage"
                :error="!!errorMessage"
                :options="structure.options"
                @update:model-value="resetInputBank"
                @filter="structure.filter">
              <template v-slot:before>
                <q-icon :name="structure.icon" />
              </template>
            </q-select>
            <q-input v-else style="width: 100%"
                     class="q-mb-sm"
                     filled
                     :dense="$q.platform.is.mobile"
                     bottom-slots
                     clearable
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
            >
              <template v-slot:before><q-icon :name="structure.icon" /></template>
            </q-input>
          </Field>
        </div>
      </q-card-section>
      <q-card-section class="row q-mt-none q-pt-none">
        <q-btn color="grey"
               outline class="full-width bg-grey-10 q-mt-sm q-pa-sm q-pr-lg q-pl-lg"
               type="submit"
               :label="$t('global.save')"
               :loading="in_request"
               :disable="in_request"
        />
      </q-card-section>
    </Form>
  </q-intersection>
</template>
<script>
import { ref, reactive, nextTick } from "vue"
import { Field, Form } from "vee-validate";
import {
  labels,
  getStructure,
  build,
  getMappedFields,
  buildInitialValues,
  getFormValuesChanged
} from "@/shared/form-presets"
import {createNamespacedHelpers} from "vuex-composition-helpers";
import PageTitle from "@/modules/main/components/page-title";
import {notifyError, notifySuccess} from "@/shared/helpers/notify";
const { useGetters, useActions } = createNamespacedHelpers('account')
export default {
  components: {
    PageTitle,
    Field,
    Form
  },
  setup (){

    const in_request = ref(false)
    const form_in_request = ref(true)

    const fieldsDefinitions = {
      bank: 'bank_code',
      agency: 'agency',
      bank_type: 'type',
      bank_number: 'current_account',
      bank_number_dv: 'current_account_dv',
    }

    const structureForm = reactive(getStructure(Object.keys(fieldsDefinitions)))

    const { banks, bank_account } = useGetters({
      banks: 'getBanksToOptions',
      bank_account: 'getPartnerBankAccount'
    })


    const { fetchBanksListAction, setBankFilterKey, updateUserPartnerBank } =
        useActions(['fetchBanksListAction', 'updateUserPartnerBank', 'setBankFilterKey'])

    structureForm.bank.options = banks
    structureForm.bank.onReset = ref(false)
    function onResetCheck(structure){
      if(structure.name === 'bank'){
        return !structure.onReset
      }
      return true
    }
    function resetInputBank(value){
      if(value && value.toString().length > 0){
        return void 0
      }
      structureForm.bank.onReset = true
      nextTick( () => structureForm.bank.onReset = false )
    }
    structureForm.bank.filter = (val, update) => {
      update(() => {
        setBankFilterKey(val)
      })
    }

    const schema = build(
        getMappedFields(Object.keys(fieldsDefinitions))
    )

    let initialValues =buildInitialValues(
        fieldsDefinitions,
        structureForm,
        bank_account.value
    );

    fetchBanksListAction().finally( () => {
      if(initialValues.bank_type){
        initialValues.bank_type = structureForm.bank_type.options.find( (o) => {
          return o.value.toString() === initialValues.bank_type.toString()
        })
      }
      if(initialValues.bank){
        initialValues.bank = structureForm.bank.options.find( (o) => {
          return o.value.toString() === initialValues.bank.toString()
        })
      }
      form_in_request.value = false
    })

    function onSubmit(values){
      let payload = getFormValuesChanged(fieldsDefinitions, initialValues, values )

      if(Object.keys(payload).length > 0){
        in_request.value = true

        updateUserPartnerBank(Object.assign(bank_account.value, payload))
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
      banks,
      in_request,
      labels,
      schema,
      initialValues,
      structureForm,
      onSubmit,
      resetInputBank,
      onResetCheck,
    };
  }
}
</script>
<style lang="scss">
/** fix bug when the value from q select is a object */
[value="[object Object]"] [type=search]{
  color: transparent;
  font-size: 0 !important;
  &::-moz-selection {
    color: transparent;
    background: transparent;
  }
  &::selection {
    color: transparent;
    background: transparent;
  }
}
</style>