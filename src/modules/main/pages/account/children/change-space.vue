<template>
  <page-title class="q-mb-lg" :title="$t('account.change_store_name')"></page-title>
  <q-intersection
      class="full-height default-shadow default-rounded bg-white full-height-intersection"
      transition="slide-up"
  >
    <Form
        class="q-gutter-md"
        :initial-values="Object.assign({},initialValues) /*Assign object to do not reactive dom object*/"
        :validation-schema="schema"
        @submit="onSubmit"
    >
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
              :debounce="structure.debounce || null"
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
  </q-intersection>
</template>
<script>
import { ref } from "vue"
import { Field, Form } from "vee-validate";
import { getStructure, build, getMappedFields, formChanged } from "@/shared/form-presets"
import {createNamespacedHelpers} from "vuex-composition-helpers";
import PageTitle from "@/modules/main/components/page-title";
import {notifySuccess, notifyError} from '@/shared/helpers/notify'

const { useActions, useGetters } = createNamespacedHelpers('account')

export default {
  components: {
    PageTitle,
    Field,
    Form
  },
  setup(){

    const { updateUserPartnerAction } = useActions(['updateUserPartnerAction'])

    const { partner } = useGetters({
      partner: 'getPartnerAccount'
    })

    const in_request = ref(false)

    const fieldsDefinitions = [
      'passwordValidation',
      'store_name',
    ]

    const structureForm = getStructure(fieldsDefinitions)

    const schema = build(
        getMappedFields(fieldsDefinitions)
    )
    let initialValues = {
      store_name: partner.value.slug,
    };

    function onSubmit(values){
      if(formChanged(initialValues, values)){

        initialValues = values
        in_request.value = true

        console.log(values.store_name)

        updateUserPartnerAction({ slug: values.store_name })
            .then(() => notifySuccess('actions.store_name_changed_success'))
            .catch(() => notifyError('actions.store_name_on_changed_error'))
            .finally( () => in_request.value = false )
      } else{
        notifySuccess('actions.store_name_changed_success')
      }
    }

    return {
      in_request,
      schema,
      initialValues,
      structureForm,
      onSubmit
    };
  }
}
</script>