<template>
    <div class="blog-lp">
        <div class="q-pa-md q-pt-md">
            <signUp />
            <partners />
            <onlineBusiness />
            <divulgation />
            <talkAboutUs class="gt-sm" />
            <skills />
            <solution />
            <info />
        </div>
        <plans />
    </div>
</template>
<script setup>
   import signUp from '@/blog-lp/sections/signUp.vue';
   import partners from '@/blog-lp/sections/partners.vue';
   import onlineBusiness from '@/blog-lp/sections/business.vue';
   import divulgation from '@/blog-lp/sections/divulgation.vue';
   import talkAboutUs from '@/blog-lp/sections/talkAboutUs.vue';
   import skills from '@/blog-lp/sections/skills.vue';
   import solution from '@/blog-lp/sections/solution.vue';
   import info from './sections/info.vue';
   import plans from './sections/plans.vue';
</script>
<style>
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap');

    p, h1, h2, h3, h4, h5, h6 {
        margin: 0px;
    }

    .blog-lp a {
        text-decoration: none;
    }

    li {
        list-style: none;
    }

    ul {
        margin: 0px;
        padding: 0px;
    }

    .blog-lp {
        font-family: "Montserrat", sans-serif !important;
        max-width: 1167px;
        margin: 0 auto;
    }

    .brands > h4,
    .online-business > h4,
    .divulgation > h4
    {
        color: #5E5E5E;
        text-align: center;
        max-width: 80%;
    }
</style>