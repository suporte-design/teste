<template>
    <p>Sem favoritos</p>
</template>
<script setup>
import { useActions } from 'vuex-composition-helpers';

const { fetchSelectedFavoritesList } = useActions({
    fetchSelectedFavoritesList: 'my_lists/fetchSelectedFavoritesList'
})


await new Promise(resolve => setTimeout(resolve, 1000))

try {
    await fetchSelectedFavoritesList()

    alert('true')
} catch (error) {
    alert('Houve um erro')
    console.log('fetchSelectedFavoritesList', error)
}
</script>