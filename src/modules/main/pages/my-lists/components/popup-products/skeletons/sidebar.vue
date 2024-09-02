<template>
    <div class="filter">

        <div class="column filter-child">
            <q-skeleton type="text" width="40%" height="25px" />
            <q-skeleton class="brands-searchbar" animation="wave" />
            <div class="brands">
                <q-skeleton height="21px" animation="wave" />
                <q-skeleton height="21px" animation="wave" />
                <q-skeleton height="21px" animation="wave" />
            </div>
        </div>
        <div class="column filter-child">
            <q-skeleton type="text" width="40%" height="25px" />
            <q-skeleton class="brands-searchbar" animation="wave" />
            <div class="brands">
                <q-skeleton height="21px" animation="wave" />
                <q-skeleton height="21px" animation="wave" />
                <q-skeleton height="21px" animation="wave" />
                <q-skeleton height="21px" animation="wave" />
                <q-skeleton height="21px" animation="wave" />
            </div>
        </div>
    </div>
</template>
<style scoped>
.filter {
    display: flex;
    flex-direction: column;
    gap: 17px;
}

.filter-child {
    border-radius: 8px;
    padding: 15px;
    border: 1px solid rgba(0, 0, 0, 0.24);
}

.filter-child strong {
    margin-bottom: 5px;
}

.brands-searchbar {
    height: 40px;
    margin: 14px 0px;
}

.brands {
    display: grid;
    gap: 10px;
}
</style>