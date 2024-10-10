<template>
    <div class="products-container">
        <div class="products">
            <q-skeleton class="product" v-for="index in 10" :key="index" />
        </div>
    </div>
</template>
<style scoped>
.products-container {
    display: grid;
    justify-content: center;
}

.products {
     display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
    justify-content: start;
}

.product {
    border-radius: 6px;
    position: relative;
    box-shadow: rgba(0, 0, 0, 0.05) 0px 0px 0px 1px;
    height: 277px;
    width: 50%;
}

@media (min-width: 640px) {
    .product {
        width: 200px;
    }

    .products {
        grid-template-columns: repeat(4, 1fr);
    }
}

@media (min-width: 1024px) {
    .products {
        grid-template-columns: repeat(5, 1fr);
    }
}
</style>