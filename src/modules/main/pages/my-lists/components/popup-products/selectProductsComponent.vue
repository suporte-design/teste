<template>
    <q-dialog persistent class="relative" ref="dialogRef" @hide="dialogHide">
        <q-card 
            ref="scrollableCard" 
            class="q-dialog-plugin relative" 
            @scroll="handleScroll"
        >
            <Header class="header-component" :dialogClose="onDialogCancel" />
            <section class="q-px-md q-pb-md">
                <div class="container">
                    <Suspense>
                        <template #default>
                            <Sidebar class="col-md-4" 
                                :price_range="getFilters?.price_range" 
                            />
                        </template>
                        <template #fallback>
                            <SidebarSkeleton class="col-md-4"/>
                        </template>
                    </Suspense>

                    <Suspense>
                        <template #default>
                            <Products class="col-md-8" />
                        </template>
                        <template #fallback>
                            <ProductsSkeleton class="col-md-8" />
                        </template>
                    </Suspense>
                </div>
            </section>
        </q-card>
    </q-dialog>
</template>
<style scoped>
    .q-card {
        max-height: 90vh;
        overflow: auto;
        position: relative;
    }
    
    .header-component {
        position: sticky;
        top: 0;
        background: white;
        z-index: 10;
    }

    .header-shadow {
        box-shadow: rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px !important;
    }
  
    .container {
        gap: 30px;
        margin-top: 25px;
        display: flex;
    }

    .container .col-md-4 {
        flex-basis: 30%;
        flex-shrink: 0;
    }
    
    .container .col-md-8 {
        flex-basis: 68%;
        flex-grow: 1;
    }

    .loading-opacity {
        opacity: 0.5;
        pointer-events: none;
    }

    @media ( min-width: 800px ) {
        :deep(.q-dialog__inner--minimized > div),
        .q-card
        {
            width: 90vw !important;
            max-width: 80vw;
            min-height: 95vh
        }
    }
</style>
<script setup>
import { useDialogPluginComponent } from 'quasar'
import { defineEmits, watch } from 'vue';
import { useActions, useGetters } from 'vuex-composition-helpers';

import Sidebar from './sidebar.vue';
import Products from './products.vue';
import SidebarSkeleton from './skeletons/sidebar.vue';
import ProductsSkeleton from './skeletons/products.vue';
import Header from './header.vue'

defineEmits([
    ...useDialogPluginComponent.emits
])

const { dialogRef, onDialogCancel } = useDialogPluginComponent()

const { getFilters, getLoading } = useGetters({
    getFilters: 'my_lists/getFilters',
    getLoading: 'my_lists/getLoading'
})

const { resetFiltersPayloads } = useActions({
    resetFiltersPayloads: 'my_lists/resetFiltersPayloads'
})


watch(getLoading, (newValue) => {
    const section = document.querySelector('section');

    if ( newValue ) section.classList.add('loading-opacity')
    else section.classList.remove('loading-opacity')
})

const handleScroll = (event) => {
    const headerComponent = document.querySelector('.header-component');
    const scrollTop = event.target.scrollTop; // Acessa o elemento que disparou o evento

    if ( scrollTop >= 20 ) headerComponent.classList.add('header-shadow')
    else headerComponent.classList.remove('header-shadow')
}

const dialogHide = () => {
    resetFiltersPayloads()
};
</script>