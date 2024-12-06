<template>
    <div class="companies-container" v-if="Object.entries(companiesData)?.length">
        <h4>
            <span>Aqui você</span>
            <span>encontra</span>
        </h4>
        <div class="divider" />
       <div class="only-companies">
        <a 
            v-for="({ logo, slug }, index) in companiesData" :key="index"
            @click="scrollTo(slug)"
            class="company"
        >
            <img :src="logo" :alt="slug" />
        </a>
       </div>
    </div>
</template>
<script setup>
import { defineProps } from 'vue';

defineProps({
    companiesData: {
        required: true,
        type: Object
    },
    scrollTo: {
        type: Function,
        required: true
    }
})
</script>
<style scoped>
.companies-container {
    display: grid;
    max-width: 1180px;
    margin: 35px 0.6rem;
    align-items: center;
    overflow: auto;
    gap: 2px;
}

h4, p, span{
    margin: 0px;
    line-height: 1;
}

h4 {
    font-size: clamp(14px, 3.9vw, 25px);
    color: #3d4c5f;
}

h4 span:last-child {
    margin-left: 0.3rem;
}

.divider {
    width: 1px;
    height: 50px;
    display: none;
    background-color: rgb(182, 175, 175);
}

.only-companies {
    display: flex;
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x mandatory;
    padding: 10px 0;
    gap: 10px;
    white-space: nowrap;
}

.only-companies::-webkit-scrollbar {
    display: none;
}

.company {
    flex: 0 0 auto; /* Itens lado a lado com largura fixa */
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);
    padding: 20px;
    border-radius: 8px;
    background-color: #fff;
    white-space: nowrap;
    display: flex;
    align-items: center;
    justify-content: center;
    max-width: 100px; /* Largura máxima */
    height: 50px; /* Altura fixa */
    cursor: pointer;
    scroll-snap-align: start; /* Alinhamento ao rolar */
}

img {
    max-width: 70px;
    min-width: 70px;
}

@media ( min-width: 769px ) {
    .companies-container {
        justify-content: center;
        margin: 45px auto;
        display: flex;
        gap: 20px;
    }

    h4, .divider {
        display: block;
    }

    h4 {
        display: grid;
    }

    h4 span:last-child {
        margin: 0px;
        letter-spacing: 0.1rem;
    }

    h4 p {
        letter-spacing: 0.1rem;
    }

    .only-companies {
        flex: none;
        justify-content: start;
    }

    .company {
        max-width: 130px;
        min-width: 130px;
        height: 70px
    }

    img {
        max-width: 90px;
        min-width: 90px;
        max-height: 40px;
        min-height: 40px
    }

    .divider {
        height: 70px;
    }
}

@media ( min-width: 1024px ) {
    .only-companies::-webkit-scrollbar {
        display: block;
    }

    .only-companies {
        max-width: 800px;
    }
}

@media ( min-width: 1280px ) {
    .only-companies {
        max-width: 920px
    }
}
</style>