<template>
  <q-btn
      @click="dialog=true"
      outline
      color="white"
      class="q-mb-lg bg-red full-width default-rounded"
      label="Upload Rpa" />
  <q-dialog v-model="dialog">
    <q-card style="width: 700px; max-width: 80vw;">
      <q-linear-progress :indeterminate="onUploading"  color="blue" />
      <q-input
          type="textarea"
          filled
          v-model="observation"
          label="Observação"
          lazy-rules
      />
      <q-uploader
          class="width-100"
          @uploading="onUploading=true"
          @finish="onUploadingSuccess"
          accept=".pdf, pdf/*"
          :form-fields="[
              {name: 'observation', value: observation},
              {name: 'mark_doc_rec', value: false}
          ]"
          field-name="file"
          :headers="[{ name:'Authorization', value: `Bearer ${token}` }]"
          label="Arraste e solte o arquivo, ou clique em adicionar"
          auto-upload
          :url="getUrl"
          multiple
      />
    </q-card>
  </q-dialog>
</template>
<script>
import { ref, watchEffect } from 'vue'
import {createNamespacedHelpers} from "vuex-composition-helpers";
import {Notify} from "quasar";
import {useI18n} from "vue-i18n";

const authNamespace = createNamespacedHelpers('auth')
export default {
  props:{
    closureId: {
      type: String,
      required: true
    }
  },
  setup (props) {

    const commissionNamespace = createNamespacedHelpers('commission')

    const { setClosedDocUploaded } = commissionNamespace.useActions(['setClosedDocUploaded'])

    const dialog = ref(false)
    const observation = ref('')

    const onUploading = ref(false)

    watchEffect( () => {
      if(! dialog.value) onUploading.value = false
    })

    const { t } = useI18n()

    const {token} = authNamespace.useState(['token'])

    function onUploadingSuccess(){
      Notify.create({
        message: t('notify.success'),
        type: 'positive',
        color: 'light-blue-8',
        position: 'top-right',
      })
      onUploading.value = false
      dialog.value = false
      setClosedDocUploaded()
    }

    return {
      token,
      dialog,
      onUploadingSuccess,
      observation,
      onUploading,
      getUrl () {
        return `http://testeapi.flip.net.br/cc/api/v3/closure/${props.closureId}/doc/upload`
      },
      open () {
        dialog.value = true
      }
    }
  }
}
</script>
<style>
.q-uploader__header{
  background-color: #222222;
}
</style>
