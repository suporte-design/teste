<template>
  <q-dialog id="dialog-pwa" ref="dialogRef" persistent>
    <q-card class="q-dialog-plugin">
      <q-form @submit="onSubmit">
        <q-toggle v-model="acceptModel" :label="acceptLabel" />

        <q-btn outline color="white" type="submit" :label="$t('global.save')"
          class="full-width bg-grey-10 q-mt-sm q-pa-sm q-pr-lg q-pl-lg" />
      </q-form>
    </q-card>
  </q-dialog>
</template>
<script setup>
import { useDialogPluginComponent } from 'quasar'
import { defineEmits, defineProps, ref } from 'vue'
import { useActions } from 'vuex-composition-helpers';
import { notifySuccess } from "@/shared/helpers/notify";

defineEmits([
  ...useDialogPluginComponent.emits
])

const props = defineProps({
  payload: {
    required: true,
    type: Object
  }
})

const { dialogRef, onDialogCancel } = useDialogPluginComponent();

const acceptModel = ref(false);
const acceptLabel = "Estou ciente que ao continuar, meu cadastro será convertido de PF para PJ.";

const { updateUserPartnerAction, fetchUserAction } = useActions({
  updateUserPartnerAction: "account/updateUserPartnerAction",
  fetchUserAction: "auth/fetchUserAction",
});

const validateForm = () => {
   /* Prevenção para caso o objeto venha sem dados */
  if ( !props.payload || Object.entries(props.payload).length == 0 ) {
    return onDialogCancel()
  }
}

const onSubmit = () => {

 validateForm()
  .then(() => {

  })

  updateUserPartnerAction(props.payload)
    .then(() => {
      notifySuccess("actions.data_changed_success");
    })
    .catch(({ errors, message }) => {
      // const notify = (error) => notifyError(error, false);
      // if (errors) Object.values(errors).forEach(notify);
      // if (message) notify(message);
      
      console.log('HouveUmErro', {
        errors,
        message
      })
    })
    .finally(() => {
      fetchUserAction();
    });
}
</script>