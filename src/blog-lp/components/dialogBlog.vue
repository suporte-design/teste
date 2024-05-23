<template>
    <q-dialog v-model="dialog" :position="isMobile ? 'bottom' : undefined">
        <FormComponent class="custom-component"/>
    </q-dialog>
</template>
<script setup>
import { useQuasar } from 'quasar';
import FormComponent from '../../modules/auth/pages/signup-blog-flipnet/components/FormComponent.vue';
import { ref, computed } from 'vue';

const $q = useQuasar()

const dialog = ref(false)

const isMobile = computed(() => {
  return $q.screen.lt.sm
})
</script>