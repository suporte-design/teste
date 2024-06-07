<template>
    <div class="share-my-store">
        <div class="column">
            <div class="my-store-title q-mb-md">
                <p class="text-black">Compartilhe seu link</p>
            </div>
            <div class="my-store-share row no-wrap q-pa-md justify-between">
                <div>
                    <span class="text-left my-store-text" v-text="links[0]" style="color: #c5c4c4"/>
                </div>
                <div class="buttons row no-wrap">
                    <div>
                        <a :href="links[0]" target="_blank">
                            <openNewIcon fill="#fff" />
                        </a>
                        <q-tooltip class="desktop-only">Abrir minha loja</q-tooltip>
                    </div>
                    <div>
                        <a href="#" @click="copy($event)">
                            <copyIcon fill="#fff" />
                        </a>
                        <q-tooltip class="desktop-only" v-text="tooltipCopyText"/>
                    </div>
                    <div>
                        <a href="#" @click="share">
                           <shareIcon fill="#fff" />
                           <q-tooltip class="desktop-only">Compartilhar link da loja</q-tooltip>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
    import openNewIcon from '@/assets/icons/openNewIcon.vue';
    import copyIcon from '@/assets/icons/copyIcon.vue'
    import shareIcon from '@/assets/icons/shareIcon.vue';
    import dialogShareActions from './dialogShareActions.vue';

    import { useGetters } from "vuex-composition-helpers";
    import { useQuasar } from 'quasar';
    import { ref } from 'vue';
    import { notifyInfo } from "@/shared/helpers/notify";

    const $q = useQuasar();

    const tooltipCopyText = ref('Copiar link da loja')

    const { links } = useGetters({
        links: "partner/getStoreLinks",
    });

    const copy = () => {
        navigator.clipboard.writeText(links.value[0])
        .then(() => {
            tooltipCopyText.value = 'Copiado'
            notifyInfo("global.copied.success")
            setTimeout(() => tooltipCopyText.value = 'Copiar link da loja', 1500)
        })
    }

    const share = () => {  
        return $q.dialog({
            persistent: true,
            component: dialogShareActions,
            componentProps: {
                link_store: links
            }
        })
    }
</script>
<style scoped>
.share-my-store {
    width: 100%;
}

.my-store-title {
    height: 12px;
}

.my-store-title p {
    font-size: min(16px, max(5vw, 18px));
}

.my-store-share {
    background-color: var(--flip-color-dark-1);
    align-items: center;
    border-radius: 8px;
    gap: 20px;
    width: 100%;
}

.my-store-share .buttons {
    position: relative;
    top: 3px;
    gap: 20px;
}

.my-store-share div:first-child {
    white-space: nowrap;
    max-width: 100%;
    overflow: auto;
}

.fas, .q-icon {
    color: #fff;
}

@media ( min-width: 599.99px ) {
    .share-my-store {
        max-width: fit-content;
    }
    
    .my-store-share div:first-child {
        width: 100%;
    }
}
</style>