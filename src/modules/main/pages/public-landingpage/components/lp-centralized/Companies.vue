<template>
    <div class="companies">
        <h4>
            <span>Aqui você</span>
            <p>Encontra</p>
        </h4>
        <div class="divider" />
        <a class="company" v-for="(company, index) in companiesData" :key="index">
            <img :src="company.logo" :alt="company.slug" />
        </a>
    </div>
</template>
<script setup>
import { defineProps } from 'vue';

defineProps({
    companiesData: {
        required: true,
        type: Object
    }
})
</script>
<style scoped>
.companies {
    display: flex;
    max-width: 1180px;
    margin: 35px auto;
    justify-content: center;
    align-items: center;
    gap: 20px;
}

h4, p {
    margin: 0px;
    line-height: 1;
}

h4 {
    font-size: clamp(14px, 4vw, 25px);
}

h4 p {
    letter-spacing: 0.1rem;
}

.divider {
    width: 1px;
    height: 80px;
    background-color: rgb(182, 175, 175);
}

.company {
    box-shadow: 0 1px 2px 0 rgba(0,0,0,.12);
    padding: 20px;
    border-radius: 8px;
    background-color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 140px;
    height: 80px
}

img {
    max-width: 100px;
    min-width: 100px;
    max-height: 40px;
    min-height: 40px
}
</style>