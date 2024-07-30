<template>
    <q-dialog class="dialog-date" ref="dialogRef" @hide="onDialogHide" persistent>
        <q-card class="q-dialog-plugin">
            <q-card-section>
                <h6 class="q-mt-none q-mb-lg q-mx-none">Selecione o período</h6>
                <q-date v-model="model" range :options="calendarOptions" />
            </q-card-section>
            <q-card-actions align="right">
                <q-btn flat label="Cancelar" @click="dialogHide" />
                <q-btn class="button-ok" label="Ok" @click="onOKClick" />
            </q-card-actions>
        </q-card>
    </q-dialog>
</template>
<script setup>
import { useDialogPluginComponent, useQuasar } from 'quasar'
import { ref, defineEmits, defineProps } from 'vue';
import moment from 'moment'
import { americanFormat, isDateValid } from '../../../../../shared/helpers/numbersManipulation';

const $q = useQuasar();

defineEmits([
    ...useDialogPluginComponent.emits
])

const props = defineProps({
    listeningCustomDate: {
        type: Function,
        required: true
    },
    method: {
        type: String
    }
})

const model = ref({ 
    from: '', 
    to: ''
});

const currentDate = moment().format('YYYY/MM/DD'),
thirtyDaysAgo = moment().subtract(89, 'days').format('YYYY/MM/DD');

const { dialogRef, onDialogHide, onDialogOK } = useDialogPluginComponent();

// METHODS

// Essa função fecha o dialog ( Caso passe pelas validaçõs ) e retorna as datas selecionadas para o Componente Pai
function onOKClick() {

    if ( !model.value?.from || !model.value?.to ) return dialogDateInvalid();

    model.value = { 
        created_at_begin: americanFormat(model.value.from), 
        created_at_end: americanFormat(model.value.to)
    }

    if ( !checkDateIsValid() ) return dialogDateInvalid();

    props.listeningCustomDate(model.value)
    onDialogOK()
}

// Essa função fecha o dialog e retorna null para o Componente Pai fazer o tratamento.
const dialogHide = () => {
    props.listeningCustomDate(null)
    onDialogHide()
}

// Configuração do componente calendário do Quasar
const calendarOptions = (date) => {
    return date >= thirtyDaysAgo && date <= currentDate
}

// Chamar essa função em tratamentos de data inválida
const dialogDateInvalid = () => {
    $q.dialog({
        title: 'Ops!',
        message: 'Por favor, selecione uma data de início e fim válidas para o período.'
    })
}

// Essa função válida se as datas selecionadas são válidas ( Se o user selecionou inicio e fim por ex )
const checkDateIsValid = () => {
    if ( 
        !isDateValid(model.value.created_at_begin, 'YYYY-MM-DD') ||
        !isDateValid(model.value.created_at_end, 'YYYY-MM-DD') 
    ) return false;

    if ( model.value.created_at_begin === model.value.created_at_end ) return false

    return true
}
</script>
<style scoped>
.button-ok {
    background-color: var(--primary-custom-color) !important;
    color: #fff
};

</style>
<style>
    .dialog-date .q-date__header,
    .q-date__calendar-item--in > button.bg-primary {
        background-color: var(--primary-custom-color) !important;
    }
    
    .dialog-date .q-date__range.text-primary,
    .dialog-date .q-date__range-from.text-primary, 
    .dialog-date .q-date__range-to.text-primary,
    .q-date__calendar-item.text-primary,
    .q-date__calendar-item--in > button.text-primary
    {
        color: var(--primary-custom-color) !important;
    }

    .dialog-date .q-date {
        margin: 0 auto !important;
        width: auto !important;
    }

    .dialog-date .q-date__range-from .q-btn, .dialog-date .q-date__range-to .q-btn {
        background-color: var(--primary-custom-color) !important;
    }
</style>