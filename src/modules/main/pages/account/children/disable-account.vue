<template>

  <q-intersection class="full-height full-height-intersection"
      transition="slide-up"
  >
    <q-card class="default-rounded full-height default-shadow" :class="{ 'q-mb-lg': $q.platform.is.mobile }">
      <q-ajax-bar
          ref="bar"
          position="bottom"
          color="blue"
          size="10px"
          skip-hijack
      />
      <q-card-section>
        <div class="text-h6 text-negative">
          Desativar conta
          <q-icon color="negative" name="sentiment_dissatisfied"></q-icon>
        </div>
        <q-item-label class="q-mt-lg text-weight-medium">Lamentamos profundamente que tenha que ir embora, vamos trabalhar mais para que no futuro você possa vir escolher ficar com a gente!</q-item-label>
        <div class="default-rounded q-mt-lg q-pa-md">
          <p class="text-weight-medium text-h5"> Algumas considerações</p>
          <p class="text-weight-medium">* Bonificações de novas vendas não serão mais geradas</p>
          <p class="text-weight-medium">* Você não receberá mais bonificações</p>
          <p class="text-weight-medium">* Sua loja no e-commerce não ficará mais acessível</p>
        </div>
      </q-card-section>
      <q-card-section class="q-pa-none">
        <Form
            class="q-gutter-md q-mt-lg"
            :initial-values="initialValues"
            :validation-schema="schema"
            @submit="onSubmit"
        >
          <q-card-section class="row items-center">

            <Field
                v-for="(structure, key) in structureForm"
                :key="key"
                :name="structure.name"
                v-slot="{ errorMessage, value, field }">

              <q-input
                       class="q-mr-sm width-fit-content-flex"
                       filled
                       bottom-slots
                       clearable
                       :stack-label="structure[' stack-label']"
                       v-bind="field"
                       :type="structure.type"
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
            <q-card-section class="row q-mt-none q-pt-none">
              <q-btn color="grey"
                     outline class="full-width bg-grey-10 q-mt-sm q-pa-sm q-pr-lg q-pl-lg"
                     type="submit"
                     :label="$t('login.recover.submit')"
                     :loading="in_request"
                     :disable="in_request"
              />
            </q-card-section>
          </q-card-section>
        </Form>
      </q-card-section>
    </q-card>
  </q-intersection>
</template>
<script>
import { ref } from "vue"
import { Field, Form } from "vee-validate";
import { labels, getStructure, build, getMappedFields } from "@/shared/form-presets"
import {createNamespacedHelpers} from "vuex-composition-helpers";
import {notifyError} from "@/shared/helpers/notify";
const { useActions } = createNamespacedHelpers('account')
export default {
  components: {
    Field,
    Form
  },
  setup(){

    const in_request = ref(false)
    const { disableAccount } = useActions({
      disableAccount: 'disableAccount'
    })
    const fieldsDefinitions = [
      'passwordValidation',
    ]

    const structureForm = getStructure(fieldsDefinitions)

    const schema = build(
        getMappedFields(fieldsDefinitions)
    )

    const initialValues = {};

    function onSubmit(){
      in_request.value = true
      disableAccount().then( () => {
        window.location.reload()
      }).catch( () => {
        in_request.value = false
        notifyError('notify.unprocessed_error_on_delete')
      })
    }

    return {
      in_request,
      labels,
      schema,
      initialValues,
      structureForm,
      onSubmit
    };
  }
}
</script>
<style scoped>
.m-negative{
  margin-top: -20px;
}
</style>