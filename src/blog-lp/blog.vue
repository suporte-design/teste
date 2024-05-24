<template>
    <div class="blog-lp">
        <signUp />
        <div class="centered">
            <partners :class="isMobile ? 'q-px-sm' : ''" />
            <onlineBusiness :class="isMobile ? 'q-px-sm' : ''" />
            <divulgation :class="isMobile ? 'q-px-sm' : ''" />
            <talkAboutUs class="gt-sm" :class="isMobile ? 'q-px-sm' : ''" />
            <skills :class="isMobile ? 'q-px-sm' : ''" />
            <solution :class="isMobile ? 'q-px-sm' : ''" />
            <info :class="isMobile ? 'q-px-sm' : ''" />
        </div>
        <plans />
        <div class="centered">
            <faq :class="isMobile ? 'q-px-sm' : ''" />
        </div>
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
import faq from './sections/faq.vue';

import { useQuasar } from 'quasar';
import { computed, onMounted } from 'vue';

const $q = useQuasar();

const isMobile = computed(() => {
    return $q.screen.lt.sm
})

const scrollToForm = () => {
    const form = document.getElementById('form-signup');
    form.scrollIntoView({ behavior: 'smooth' });
}

const observerChangedHeight = () => {
    console.log('Size landing page', document.body.scrollHeight)
    const observer = new MutationObserver(function (mutations) {
        mutations.forEach(function () {
            console.log('Size landing page', document.body.scrollHeight)
            window.parent.postMessage(document.body.scrollHeight, '*');
        });
    });

    const config = { attributes: true, childList: true, subtree: true };
    observer.observe(document.body, config);
}

onMounted(() => {
    const buttonsGoToForm = Array.from(document.querySelectorAll('.button-go-to-form'));

    buttonsGoToForm.forEach(btn => {
        btn.addEventListener('click', () => scrollToForm())
    })

    observerChangedHeight()
})
</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap');
p,
h1,
h2,
h3,
h4,
h5,
h6 {
    margin: 0px;
}

.max-width {
    max-width: 1167px;
}

.blog-lp a {
    text-decoration: none;
}

.blog-lp .centered {
    max-width: 1167px;
    padding: 0px 10px;
    margin: 0 auto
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
}

.brands>h4,
.online-business>h4,
.divulgation>h4 {
    color: #5E5E5E;
    text-align: center;
    max-width: 80%;
}


.window-width {
    width: fit-content !important;
}

.auth {
    background: transparent !important;
    min-height: 100% !important;
}

.sign-up .center .auth p.text-justify {
    color: #5F6368;
}

.form {
    height: fit-content !important;
}
</style>