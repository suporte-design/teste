<template>
    <div class="flex">
        <p>Meus Favoritos</p>
        <GroupBy />
    </div>
</template>
<script setup>
    import GroupBy from './groupBy.vue';
</script>
<style scoped>
.flex {
    justify-content: space-between;
    align-items: center;
}

p {
    text-align: left;
    font-size: clamp(18px, 4vw, 26px);
    font-weight: 400;
    margin: 0px;
}
</style>