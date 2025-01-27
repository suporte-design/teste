<template>
  <q-dialog ref="dialogRef">
    <q-card class="q-dialog-plugin q-pa-md">

      <div class="toolbar">
        <h6 class="text-h6">Revise seus dados</h6>
        <q-btn flat icon="close" @click="onDialogCancel" />
      </div>

      <q-form @submit="onSubmit">
        <div v-for="(value, key) in payload" :key="key" class="q-mt-md">

          <div v-if="key && key !== 'pf_pj'">
            <div v-if="key !== 'pj_cnaes'">
              <strong v-html="$t(`forms.${getI18nPathForField(key)}`)" />
              <p 
                v-text="value"
                class="text-body2 q-mb-sm"
              />
            </div>
  
            <div v-if="key == 'pj_cnaes'">
              <strong v-html="$t(`forms.${getI18nPathForField(key)}`)"/>
              <ul>
                <li 
                  v-for="(cnaeValue, cnaeKey) in value" :key="cnaeKey"
                  class="text-body2"
                >
                  {{ getDescriptionOfSelectedCnae(cnaeValue) }}
                </li>
              </ul>
            </div>
  
            <q-separator />
          </div>

        </div>

        <q-toggle class="text-body2 q-mb-sm" color="dark" v-model="acceptModel">
          <span>
            Ao migrar sua conta para PJ, você concorda com os
            <a 
              target="_blank" 
              href="https://flip.net.br/termos_de_uso/"
              @click.stop
            >
            Termos de uso da plataforma
            </a>.
          </span>
        </q-toggle>
        <q-btn 
          outline 
          color="white" 
          type="submit" 
          :label="$t('global.save')"
          class="full-width bg-grey-10 q-mt-sm q-pa-sm q-pr-lg q-pl-lg round-sm"
          :loading="isSubmitting"
          :disable="!acceptModel" 
        />
      </q-form>
    </q-card>
  </q-dialog>
</template>
<script setup>
import { useDialogPluginComponent } from 'quasar'
import { defineEmits, defineProps, ref } from 'vue'
import { useGetters } from 'vuex-composition-helpers';

defineEmits([
  ...useDialogPluginComponent.emits
])

const props = defineProps({
  payload: {
    required: true,
    type: Object
  },
  canSendData: {
    type: Function,
    required: true
  }
})

const { dialogRef, onDialogCancel } = useDialogPluginComponent();

const isSubmitting = ref(false);
const acceptModel = ref(false);

const { getCnaes } = useGetters({
  getCnaes: "auth/getSignUpCnaes",
});

const { mei, me } = getCnaes.value;


/* Obtém a descrição do CNAE selecionado */
const getDescriptionOfSelectedCnae = ( cnaeSelected ) => {

  // Combina todos os CNAEs disponíveis no getter (MEI e ME)
  const allAvailableCnaes = [...mei, ...me]
  
  return allAvailableCnaes.find(cnae => cnae.external_id == cnaeSelected).description
}


/* Mapeia um nome de campo para sua chave correspondente no i18n. */
const getI18nPathForField = (fieldName) => {
  const fieldMappings = {
    "labels.fantasy_name": "pj_fantasia",
    "labels.social_name": "pj_razaosocial",
    "labels.document_pj": "pj_cnpj",
    "tips.pj_cnaes_selected": "pj_cnaes"
  };

  // Encontra a chave cuja propriedade tem o valor igual a fieldName
  const entry = Object.entries(fieldMappings).find(
    ([, value]) => value === fieldName
  );

  // Retorna a chave correspondente (Propriedade do i18n)
  return entry ? entry[0] : null; 
};

const onSubmit = () => {
  props.canSendData()
  onDialogCancel()
}
</script>
<style scoped>
.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between  
}

h6 {
  margin: 0px
}

a {
  color: #0984e3
}

:deep(.q-toggle__label) {
  line-height: 1.2
}

ul {
  padding-left: 16px;
  display: grid;
  gap: 0.3rem;
  margin-top: 0.3rem;
}

.q-toggle {
  margin-top: 32px
}
</style>