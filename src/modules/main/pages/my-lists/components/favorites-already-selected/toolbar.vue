<template>
    <div class="flex">
        <div>Meus Favoritos</div>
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

.flex > div {
    text-align: left;
    font-size: clamp(16px, 4vw, 26px);
    font-weight: 400;
    margin: 0px;
}
</style>