<template>
  <page-title class="q-mb-lg" :title="$t(pageTitleFromI18n)" />

  <q-intersection class="full-height default-shadow default-rounded bg-white full-height-intersection"
    transition="slide-up">
    <div class="q-px-lg q-pt-lg q-mb-none text-weight-medium text-justify">


      <div v-if="isCurrentlyPartnerPF" class="card-attention text-white q-pa-md">
        <q-list bordered class="rounded-borders text-dark">
          <q-expansion-item 
            expand-separator icon="info" 
            label="Instruções (Leitura Obrigatória)" 
            color="red"
            caption="Clique para ler as instruções" 
            header-class="text-red" 
            @show="instructionsOpened = true"
          >
            <q-card>
              <q-card-section>
                <div class="instructions">
                  <ul>
                    <li v-for="(instruction, index) in instructions" :key="index" v-html="instruction" />
                  </ul>
                </div>
              </q-card-section>
            </q-card>
          </q-expansion-item>
        </q-list>
      </div>



    </div>
    <Form 
      class="q-gutter-md" 
      :initial-values="initialValues" 
      :validation-schema="schema" 
      @submit="onSubmit"
      @invalid-submit="onInvalidSubmit"
      ref="refForm"
    >
      <q-card-section class="row form-inputs-content justify-between">
        <Field 
          v-for="(structure, key) in structureForm" :key="key" 
          :name="structure.name"
          v-slot="{ errorMessage, value, field }"
        >
          <q-input 
            filled clearable bottom-slots 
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
            :disable="!!(structure.name == 'document_pj' && hasCNPJFromService)"
          >
            <template v-slot:before>
              <q-icon :name="structure.icon" />
            </template>
          </q-input>
          <span 
            v-if="structure.name == 'document_pj' && hasCNPJFromService"
            class="field-pj-notice"
          >
            Para alterar seu CNPJ, entre em contato com o nosso suporte
          </span>
        </Field>

        <q-separator />

        <Suspense v-if="isCurrentlyPartnerPF">
          <template #default>
            <FormCnaesComponent checkboxSize="sm" checkboxColor="dark" @getCnaes="setCnaes" class="q-mt-md" />
          </template>
          <template #fallback>
            <FormCnaesSkeleton />
          </template>
        </Suspense>

      </q-card-section>
      <q-card-section class="row q-mt-none q-pt-none">
        <q-btn outline color="white" type="submit" :loading="isSubmitting"
          :label="isCurrentlyPartnerPF ? 'Continuar' : 'Atualizar'"
          class="full-width bg-grey-10 q-mt-sm q-pa-sm q-pr-lg q-pl-lg" />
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
import { scrollIntoView } from "@/shared/helpers/scroll.js";
import { notifyError, notifySuccess } from "@/shared/helpers/notify";
import { useGetters, useActions } from "vuex-composition-helpers";
import { Field, Form } from "vee-validate";
import { ref, computed, defineAsyncComponent, watch } from "vue";
import { useQuasar } from "quasar";
import { useRouter } from 'vue-router'

import PageTitle from "@/modules/main/components/page-title";
import FormCnaesSkeleton from "@/modules/auth/pages/signup-blog-flipnet/components/skeletons/CnaesComponentSkeleton.vue"
const FormCnaesComponent = defineAsyncComponent(() =>
  import("@/modules/auth/pages/signup-blog-flipnet/components/FormCnaesComponent")
)
const DialogConfirmComponent = defineAsyncComponent(() =>
  import("@/modules/main/pages/account/components/DialogConfirmPFToPJChange")
);

const router = useRouter()
const $q = useQuasar();

const refForm = ref(null);
const isSubmitting = ref(false);
const instructionsOpened = ref(false);
const cnaesData = ref([]);
const instructions = [
  `Ao continuar, seu cadastro será alterado de Pessoa Física (PF) para Pessoa Jurídica (PJ). 
    <strong>Essa ação não pode ser desfeita.</strong>
   <a class="cursor-pointer" 
        target="_blank" 
        href="https://mag.flip.net.br/blog/vale-a-pena-abrir-seu-mei-sendo-criador-de-conteudo/"
        style="color: #0984e3"
      >
        Entenda os benefícios desta ação clicando aqui
      </a>
  `,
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

const { fetchBlogSignUpSkeleton, updateUserPartnerAction, fetchUserAction } = useActions({
  fetchBlogSignUpSkeleton: "auth/fetchBlogSignUpSkeleton",
  updateUserPartnerAction: "account/updateUserPartnerAction",
  fetchUserAction: "auth/fetchUserAction",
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

const pageTitleFromI18n = computed(() => {
  return isCurrentlyPartnerPF.value ?
    'account.company_data.title.migrate' :
    'account.company_data.title.update'
})

/* Verifica se o CNPJ já veio preenchido do serviço ( se sim, desabilita o field CNPJ ) */
const hasCNPJFromService = computed(() => getUser.value?.partner?.pj_cnpj);


/** Se o usuário já é PJ, redireciona para 'Meus dados' 
 * Importante para caso o usuario entre pela rota direta 'account/edit/company-data'
 * **/
watch(() => isCurrentlyPartnerPF.value, (value) => {
  if ( !value ) router.replace('/account/edit/personal-info')
}, { immediate: true })



const addAnimationInInstructionsElement = () => {
  const instructions = document.querySelector('.card-attention');

  instructions.classList.add('shake-horizontal');

  instructions.addEventListener('animationend', () => {
    instructions.classList.remove('shake-horizontal');
  })
}



/* Função de validação do form */
const validateForm = async (values) => {
  const payload = getFormValuesChanged(fieldsDefinitions, initialValues, values);

  if (Object.keys(payload).length === 0) {
    return Promise.reject('Você não alterou nenhum campo')
  }

  if (cnaesData.value.length === 0) {
    return Promise.reject('Para prosseguir, preencha os CNAES');
  }

  if (!instructionsOpened.value) {
    scrollIntoView('.card-attention')
    setTimeout(() => {
      addAnimationInInstructionsElement()
    }, 550);

    return Promise.reject('Para prosseguir, leia atentamente as instruções');
  }

  return Promise.resolve();
};


/* Função executada quando o form tem erros */
const onInvalidSubmit = ({ errors }) => {
  const firstFieldWithError = Object.keys(errors)[0];  // Pega o primeiro campo com erro

  if (firstFieldWithError) {
    scrollIntoView(`[name="${firstFieldWithError}"]`)  // Rola até o primeiro campo com erro
    notifyError('Por favor, preencha todos os campos corretamente.', true, 'bottom')
  }
}


const onSubmit = async (values) => {

  let payload = getFormValuesChanged(fieldsDefinitions, initialValues, values);

  payload = {
    ...payload,
    ...(isCurrentlyPartnerPF.value && { pf_pj: "PJ", pj_cnaes: cnaesData.value })
  };

  try {
    await validateForm(values)

    // Parceiro PF migrando para PJ: Aguarda confirmação no Dialog de Review para salvar os dados no serviço 
    $q.dialog({
        component: DialogConfirmComponent,
        componentProps: {
        payload: payload,
        canSendData: () => {
          sendData(payload, values, true)
        }
      }
    })
  } catch (error) {
    notifyError(
      error, true, 'bottom'
    );
  }
};

const sendData = (payload, values, canReload) => {
  isSubmitting.value = true;

  updateUserPartnerAction(payload)
    .then(() => {
      initialValues = values;
      notifySuccess("actions.data_changed_success");

      if ( canReload ) {
        location.href = "/account/edit/personal-info"
      }

    })
    .catch(({ errors, message }) => {
      const notify = (error) => notifyError(error, false);
      if (errors) Object.values(errors).forEach(notify);
      if (message) notify(message);
    })
    .finally(() => {
      isSubmitting.value = false;
      fetchUserAction();
    });
}


function setCnaes(emittedCnaes) {
  cnaesData.value = emittedCnaes;
}

fetchBlogSignUpSkeleton("flipnet")
</script>
<style scoped lang="scss">
:deep(.q-toggle__label) {
  font-size: clamp(0.85rem, 3.5vw, 0.95rem)
}

.cnaes :deep(.q-option-group .q-checkbox__label) {
  font-size: clamp(0.7rem, 3.5vw, 0.8rem) !important;
  font-weight: 500
}

.cnaes :deep(.q-option-group) {
  gap: 0px
}

:deep(.title span) {
  font-size: clamp(0.85rem, 4vw, 0.95rem) !important
}

:deep(.list-title) {
  color: #000 !important
}

:deep(.q-item__label) {
  text-align: left
}

.field-pj-notice {
  position: relative;
  font-size: clamp(0.8rem, 3vw, 0.9rem)
}

.mobile {
  .field-pj-notice {
    padding-left: 30px;
    top: -0.4rem;
  }
}

.desktop {
  .field-pj-notice {
    padding-left: 38px;
    top: -1rem;
  }
}

p {
  margin: 0px
}

.instructions {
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
      font-weight: 400;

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
  color: #000;
  padding: 0px 0px 16px 0px;
}
</style>