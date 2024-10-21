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
    margin: 35px 0.6rem 35px 0.6rem;
    align-items: center;
    gap: 10px;
}

h4, p, span{
    margin: 0px;
    line-height: 1;
}

h4 {
    font-size: clamp(16px, 4vw, 25px);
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
    scroll-snap-align: start;
    overflow-y: auto;
    display: flex;
    scroll-snap-type: x mandatory;
    padding: 10px 0;
    gap: 10px;
}

.company {
    flex: 0 0 auto; /* Itens lado a lado com largura fixa */
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);
    padding: 20px;
    border-radius: 8px;
    background-color: #fff;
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

.only-companies::-webkit-scrollbar {
    display: none;
}

@media ( min-width: 640px ) {
    .companies-container {
        justify-content: center;
        margin: 45px auto;
        max-width: 1180px;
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
</style>