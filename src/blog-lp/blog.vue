<template>
    <div class="q-pa-md blog-lp">
        <signUp />
        <partners />
        <onlineBusiness />
        <!-- <divulgation /> -->
    </div>
</template>
<script setup>
   import signUp from './components/signUp.vue';
   import partners from './components/partners.vue';
   import onlineBusiness from './components/onlineBusiness.vue'
//    import divulgation from './components/blogDivulgation.vue';
</script>
<style>
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap');

    p, h1, h2, h3, h4, h5, h6 {
        margin: 0px;
    }

    .blog-lp {
        font-family: "Montserrat", sans-serif !important;
        max-width: 1167px;
        margin: 0 auto;
    }

    .brands h4,
    .online-business h4,
    .divulgation h4
    {
        color: #5E5E5E;
        text-align: center;
        max-width: 80%;
    }
</style>