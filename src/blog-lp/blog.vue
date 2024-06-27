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

const receiveUrlParams = () => {
  // Ouve as mensagens da janela principal
  window.addEventListener('message', (event) => {
    // Verifica a origem da mensagem
    if (event.origin !== 'https://flip.net.br') {
        console.log('URL diferente')
        return
    }

    // Verifica o tipo de mensagem e atualiza os parâmetros
    console.log('Post message recebido');
    if (event.data.type === 'urlParamsSignUp') {
      const utmParams = event.data.params;

      console.log('UTM params received', utmParams);
    }
  });
};

onMounted(() => {
    receiveUrlParams();

    const buttonsGoToForm = Array.from(document.querySelectorAll('.button-go-to-form'));

    buttonsGoToForm.forEach(btn => {
        btn.addEventListener('click', () => scrollToForm())
    })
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

.blog-lp .anchor-link-external {
    color: #5F6368;
}

.blog-lp .button-scale-animation {
    -webkit-transition: all 0.4s cubic-bezier(.5, .24, 0, 1);
    transition: all 0.4s cubic-bezier(.5, .24, 0, 1);
}

.blog-lp .button-scale-animation:hover {
    transform: translateY(-0.25em);
    box-shadow: 0 0 0.5em 0em var(--flip-color-primary);
    border-color: var(--flip-color-primary);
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