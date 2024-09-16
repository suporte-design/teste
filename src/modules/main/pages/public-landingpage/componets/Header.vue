<template>
    <p>Header</p>
</template>
<script setup>
    import { watch } from "vue";
    import { useGetters } from "vuex-composition-helpers";

    const { getInfluencerHeaderData } = useGetters({
        getInfluencerHeaderData: "public_landingpage/getInfluencerHeaderData"
    })

    watch(getInfluencerHeaderData, ( output ) => {
        console.log('HeaderData', output)
    }, { deep: true })
</script>