<template>
    <q-dialog ref="dialogRef" @hide="onDialogHide">
        <q-card class="q-dialog-plugin">
            <q-card-section>
                <div class="navbar">
                    <q-icon name="check_circle" />
                    <h4>
                        Cupom copiado
                    </h4>
                </div>
                <p class="q-mt-md">Aproveite seu cupom em toda loja {{ companyData?.slug }}</p>
            </q-card-section>
            <q-card-actions align="right">
                <q-btn 
                    @click="onDialogCancel" 
                    color="primary" 
                    label="Voltar"
                />
                <q-btn 
                    @click="goToStore(companyData?.link_store[0])" 
                    color="primary" 
                    :label="'Ir para ' + companyData?.slug " 
                />
            </q-card-actions>
        </q-card>
    </q-dialog>
</template>

<script setup>
import { useDialogPluginComponent } from 'quasar'
import { defineEmits, defineProps } from 'vue';

defineEmits([
    ...useDialogPluginComponent.emits
])

defineProps({
    companyData: {
        type: Object,
        required: true
    },
    goToStore: Function
})

const { dialogRef, onDialogHide, onDialogCancel } = useDialogPluginComponent()
</script>
<style scoped>
.q-card {
    padding: 8px
}

.navbar {
    display: flex;
    align-items: center;
    gap: 10px;
}

.navbar .q-icon {
    color: rgba(22, 160, 133, 1.0);
    font-size: 1.3rem;
}

.navbar h4 {
    margin: 0px;
    line-height: 1;
    color: rgba(22, 160, 133, 1.0);
    font-size: clamp(13px, 3.2vw, 19px) !important;
    font-weight: 500;
}

p {
    font-size: clamp(11px, 3vw, 15px) !important;
}

.q-card__actions .q-btn {
    text-transform: initial;
    border-radius: 100px;
    padding: 0.4rem 1rem;
}

.q-card__actions .q-btn::before {
    box-shadow: none !important;
}

.q-card__actions .q-btn:first-child {
    background-color: transparent !important;
    color: #222 !important
}

.q-card__actions .q-btn:first-child:hover {
    background-color: #f8fafc !important;
}

.q-card__actions .q-btn:last-child {
    background-color: #222 !important;
}

.q-card__actions .q-btn:last-child:hover {
    background-color: #1e293b !important;
}
</style>