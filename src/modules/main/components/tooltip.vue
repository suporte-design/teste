<template>
    <q-btn flat round :ripple="false" color="dark" icon="help" v-if="tooltip_message" class="tooltip-flipnet"
        @touchstart.stop="tooltipEvents.handleTouchStart" @mouseenter="tooltipEvents.handleMouseEnter"
        @mouseleave="tooltipEvents.handleMouseLeave" ref="tooltipTarget">
        <q-tooltip v-model="tooltipVisible" class="bg-dark" persistent :offset="[5, 5]">
            {{ $t(tooltip_message) }}
        </q-tooltip>
    </q-btn>
</template>
<script setup>
import { useQuasar } from 'quasar';
import { computed, onBeforeUnmount, onMounted, ref, defineProps } from 'vue';

defineProps({
    tooltip_message: {
        type: String,
        required: true
    }
})

const $q = useQuasar();

const isMobile = computed(() => {
    return $q.screen.lt.md
});

const tooltipTarget = ref(null)

const tooltipVisible = ref(false);

// Funções de eventos do tooltip
const tooltipEvents = {
    handleTouchStart(event) {
        if (isMobile.value) {
            event.stopImmediatePropagation();
            tooltipVisible.value = !tooltipVisible.value;
        }
    },
    handleMouseEnter() {
        if (!isMobile.value) {
            tooltipVisible.value = true;
        }
    },
    handleMouseLeave() {
        if (!isMobile.value) {
            tooltipVisible.value = false;
        }
    },
    handleClickOutside(event) {
        const tooltipElement = tooltipTarget.value?.$el || tooltipTarget.value;

        if (
            tooltipElement instanceof HTMLElement &&
            !tooltipElement.contains(event.target) &&
            !event.target.closest(".q-tooltip")
        ) {
            tooltipVisible.value = false;
        }
    }
};

onMounted(() => {
    document.addEventListener('click', tooltipEvents.handleClickOutside);
})

onBeforeUnmount(() => {
    document.removeEventListener('click', tooltipEvents.handleClickOutside);
});

</script>
<style>
    .tooltip-flipnet .icon-helper, .tooltip-flipnet .q-icon {
        width: 12px  !important; /* Set a fixed width for the icon */
        height: 12px  !important; /* Set a fixed height for the icon */
        display: inline-block !important; /* Ensure the icon doesn't expand the button */
        line-height: 12px  !important; /* Align the icon vertically */
    }


</style>