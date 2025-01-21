<template>
  <page-title class="q-mb-lg" :title="$t('account.company_data.title')" />

  <q-intersection
    class="full-height default-shadow default-rounded bg-white full-height-intersection"
    transition="slide-up"
  >
    <div
      class="q-pa-lg bg-grey-3 q-mb-md text-weight-medium text-justify"
    > 


    <div v-if="isCurrentlyPartnerPF" class="q-pa-sm"> 
      Atualizar dados da minha empresa
    </div>
    <div 
      v-else
      class="card-attention text-white q-pa-md"
    >
      <div>
        <q-icon name="info" size="1.3rem" />
        <h4 class="color-white">Atenção</h4>
      </div>
      <p 
        v-html="$t('account.company_data.info')" 
      />
    </div>

    </div>
    <Form
      class="q-gutter-md q-mt-lg"
      :initial-values="initialValues"
      :validation-schema="schema"
      @submit="onSubmit"
    >
      <q-card-section class="row form-inputs-content justify-between">
        <Field
          v-for="(structure, key) in structureForm"
          :key="key"
          :name="structure.name"
          v-slot="{ errorMessage, value, field }"
        >
          <q-input
            filled
            clearable
            bottom-slots
            v-bind="field"
            class="q-mb-sm"
            style="width: 100%"
            :type="structure.type"
            :mask="structure.mask"
            :model-value="value"
            :label="structure.label"
            :error="!!errorMessage"
            :error-message="errorMessage"
            :dense="$q.platform.is.mobile"
            :counter="!!structure.maxlength"
            :maxlength="structure.maxlength"
            :stack-label="structure['stack-label']"
            :disable="!!(structure.name == 'document_pj' && value)"
          >
            <template v-slot:before>
              <q-icon :name="structure.icon" />
            </template>
          </q-input>
        </Field>
        
        <Suspense>
          <template #default>
            <FormCnaesComponent checkboxSize="sm" checkboxColor="dark" @getCnaes="setCnaes" />
          </template>
          <template #fallback>
            <FormCnaesSkeleton />
          </template>
        </Suspense>

        <div class="instructions" v-if="!isCurrentlyPartnerPF">
          <h6 class="text-subtitle1">Instruções:</h6>
          <ul>
            <li v-for="(instruction, index) in instructions" :key="index" v-html="instruction" />
          </ul>
        </div>

        <!-- <q-toggle v-if="isCurrentlyPartnerPF" v-model="acceptModel" :label="acceptLabel" /> -->
      </q-card-section>
      <q-card-section class="row q-mt-none q-pt-none">
        <q-btn
          outline
          color="white"
          type="submit"
          :loading="in_request"
          :disable="in_request"
          :label="$t('global.save')"
          class="full-width bg-grey-10 q-mt-sm q-pa-sm q-pr-lg q-pl-lg"
        />
      </q-card-section>
    </Form>
  </q-intersection>
</template>
<script setup>
import {
  build,
  getStructure,
  getMappedFields,
  buildInitialValues,
  getFormValuesChanged,
} from "@/shared/form-presets";
import { notifyError } from "@/shared/helpers/notify";
import { useGetters, useActions } from "vuex-composition-helpers";
import { Field, Form } from "vee-validate";
import { ref, computed, defineAsyncComponent } from "vue";
import { useQuasar } from "quasar";

import PageTitle from "@/modules/main/components/page-title";
import FormCnaesSkeleton from "@/modules/auth/pages/signup-blog-flipnet/components/skeletons/CnaesComponentSkeleton.vue"
const FormCnaesComponent = defineAsyncComponent(() => 
  import("@/modules/auth/pages/signup-blog-flipnet/components/FormCnaesComponent")
)
const DialogConfirmComponent = defineAsyncComponent(() => 
  import("./company-data/DialogConfirmPFToPJChange.vue")
);

const $q = useQuasar();

const cnaesData = ref([]);
const in_request = ref(false);
// const acceptModel = ref(false);
// const acceptLabel = "Estou ciente que ao salvar, meu cadastro será convertido de PF para PJ.";
const instructions = [
  `Ao prosseguir, você estará convertendo a sua conta PF em PJ, esta ação não pode ser desfeita.
  <a class="cursor-pointer" 
  target="_blank" 
  href="https://mag.flip.net.br/blog/vale-a-pena-abrir-seu-mei-sendo-criador-de-conteudo/">
  Entenda os benefícios desta ação clicando aqui
  </a>`,
  "Caso sua empresa não atenda um ou mais requisitos, você poderá continuar recebendo como pessoa física.",
  "A sua empresa deverá emitir nota fiscal com CNAE compatível, você pode checar a lista de CNAES clicando aqui.",
  "Você deverá ser sócio da empresa informada, os seu nome e CPF serão usados como nome do contato principal.",
  "É premissa para o recebimento de valores, a emissão de nota fiscal, haverá área especifica para upload ao final de cada período que será informada oportunamente.",
  "Ao prosseguir, você deve aceitar novamente os termos de uso da plataforma.",
  "Escolher um ou mais CNAES",
]

const { partner, getUser } = useGetters({
  partner: "account/getPartnerAccount",
  getUser: "auth/getUser",
});

const { fetchBlogSignUpSkeleton } = useActions({
  fetchBlogSignUpSkeleton: "auth/fetchBlogSignUpSkeleton"
});

const fieldsDefinitions = {
  fantasy_name: "pj_fantasia",
  social_name: "pj_razaosocial",
  document_pj: "pj_cnpj",
};

const structureForm = getStructure(Object.keys(fieldsDefinitions));
const schema = build(getMappedFields(Object.keys(fieldsDefinitions)));

let initialValues = buildInitialValues(
  fieldsDefinitions,
  structureForm,
  partner.value
);

const isCurrentlyPartnerPF = computed(() => getUser.value?.partner?.pf_pj === "PF");

const validateForm = (payload) => {

  if (cnaesData.value.length === 0) return Promise.reject('Para prosseguir, preencha os CNAES')

  if ( Object.keys(payload).length == 0 ) return Promise.reject('Houve um erro no payload')

  return Promise.resolve()
}

const onSubmit = (values) => {
  let payload = getFormValuesChanged(fieldsDefinitions, initialValues, values);
  payload.pf_pj = "PJ";

  // updateUserPartnerAction(payload)
  //       .then(() => {
  //         initialValues = values;
  //         notifySuccess("actions.data_changed_success");
  //       })
  //       .catch(({ errors, message }) => {
  //         const notify = (error) => notifyError(error, false);
  //         if (errors) Object.values(errors).forEach(notify);
  //         if (message) notify(message);
  //       })
  //       .finally(() => {
  //         in_request.value = false;
  //         fetchUserAction();
  //       });

  validateForm(payload)
    .then(() => {
      $q.dialog({
        component: DialogConfirmComponent,
        componentProps: {
          payload: payload
        }
      })
    })
    .catch((error) => {
      notifyError(
        error, true, 'bottom'
      );
    })
};

function setCnaes(emittedCnaes) {
  cnaesData.value = emittedCnaes;
}

fetchBlogSignUpSkeleton("flipnet")
</script>
<style scoped lang="scss">
  :deep(.q-toggle__label.q-anchor--skip) {
    font-size: clamp(0.85rem, 3.5vw, 0.95rem)
  }

  :deep(.q-checkbox__label) {
    font-size: clamp(0.85rem, 3.5vw, 0.9rem)
  }

  :deep(.list-title) {
    color: #000 !important
  }

  p {
    margin: 0px
  }

  .instructions {
    margin-top: 2rem;

    h6 {
      margin: 0px;
    }

    ul {
      display: grid;
      gap: 0.5rem;
      counter-reset: item;
      list-style: none;
      padding-left: 0px;

      li {
        counter-increment: item;
        padding-left: 0.2rem;

        &::before {
          content: counter(item) ")";
          padding-right: 0.4rem;
          font-weight: bold;
          color: #333;
        }
      }
    }
  }

  .card-attention {
    border-radius: 4px; 
    background: #d63031;

    > div {
      display: flex;
      align-items: center;
      gap: 0.4rem;
    }

    h4 {
      font-size: 1rem;
      margin: 0px;
      padding: 0px
    }

    p {
      font-weight: 400;
    }
  }
</style>