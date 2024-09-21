<template>
    <q-dialog
        v-model="showSidebar"
        position="right"
        :maximized="true"
        style="margin: 0; padding: 0"
        @hide="setSidebarStatus(false)"
    >
    <q-card class="full-height" style="width: 220px">
      <q-list bordered separator>
        <q-item
          :key="i"
          clickable
          v-ripple
          v-for="(menu, i) in data"
          @click="handleMenuClick(menu.title)"
        >
          <q-item-section class="text-uppercase"
            ><b>{{ menu.title }}</b></q-item-section
          >
        </q-item>
      </q-list>
    </q-card>
  </q-dialog>
</template>
<script setup>
import { defineProps, ref, watch } from "vue";
import { useGetters, useActions } from "vuex-composition-helpers";

defineProps({
  data: {
    type: Array,
    required: true,
  },
  handleMenuClick: Function,
});

const showSidebar = ref(false)

const { setSidebarStatus } = useActions({
    setSidebarStatus: 'public_landingpage/setSidebarStatus'
})

const { getSidebarStatus } = useGetters({
    getSidebarStatus: 'public_landingpage/getSidebarStatus'
})

watch(() => getSidebarStatus.value, (newValue) => {
    showSidebar.value = newValue
})
</script>