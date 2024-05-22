<template>
    <section class="sign-up text-white">
        <div class="center max-width">
            <div>
                <p class="easy-text">Simples e fácil</p>
                <h4>Divulgue marcas e tenha uma renda extra</h4>
                <p class="sign-up-text">
                    Faça parte do <strong>Flip.net</strong> e receba comissões que podem ultrapassar 
                    <strong>10.000 reais mensais.</strong>
                </p>
                <signUpBlogPage v-if="isMobile">
                   <template v-slot:title>
                       <h2 class="title-sign-up">
                           <strong>Crie sua conta</strong>
                           <p>Em apenas <span>3 passos</span></p>
                       </h2>
                   </template>
               </signUpBlogPage>
                <div class="sign-up-description">
                    <q-separator vertical class="q-mr-md"/>
                    <div>
                        <p>A gente te ajuda a crescer</p>
                        <p>
                           Ao se cadastrar, você terá todo o suporte e
                           conhecimento necessários para a alcançar suas metas!
                       </p>
                    </div>
                </div>
           </div>
           <signUpBlogPage v-if="!isMobile">
               <template v-slot:title>
                   <h2 class="title-sign-up">
                       <strong>Crie sua conta</strong>
                       <p>Em apenas <span>3 passos</span></p>
                   </h2>
               </template>
           </signUpBlogPage>
        </div>
     </section>
</template>
<script setup>
  import signUpBlogPage from '@/modules/auth/pages/signup-blog-flipnet/SignupBlogPage.vue';
  import { useQuasar } from 'quasar';
  import { computed } from 'vue';

  const $q = useQuasar();

  const isMobile = computed(() => {
    return $q.screen.lt.sm
  })
</script>
<style>
.sign-up {
    background-image: url('../../assets/background-blog-lp.png');
    background-size: cover;
    background-repeat: no-repeat;
    padding: 49px 19px 30px 19px;
    position: relative;
}

.sign-up .center {
    display: flex;
    justify-content: space-between;
    margin: 0 auto;
    gap: 30px;
}

.sign-up .center > div:first-child p.easy-text {
    font-size: max(20px, min(4vw, 23px));
}

.sign-up .center > div:first-child p {
    font-size: max(14px, min(4vw, 23px));
    font-weight: 300;
    color: #FFFDFD;
}

.sign-up .center .q-card__section .q-gutter-md > div {
    margin-top: 0px;
}

.sign-up .center .q-card__section a {
    height: fit-content;
}

.sign-up .center .q-card__section .q-btn {
    margin-top: 17px;
}

.sign-up h4 {
    margin: 25px 0px 15px 0px;
    font-size: max(36.98px, min(5vw, 62px));
    font-weight: bold;
    color: #FFFCFC;
    line-height: 1.2;
}

.sign-up .title-sign-up {
    margin-bottom: 27px;
}

.sign-up .q-gutter-md .q-anchor--skip {
    color: #000 !important;
    font-size: 12px;
}

.sign-up .title-sign-up, .sign-up .center h2.title-sign-up p {
    font-size: max(20px, min(5vw, 22px));
    line-height: 1.5;
    font-weight: 500;
    color: #000 !important;
}

.title-sign-up span {
    color: var(--flip-color-primary);
    font-weight: 700;
    text-transform: uppercase;
}

.center .sign-up-description {
    display: flex;
    padding: 10.76px 16.13px;
    align-items: center;
    background-color: #fff;
    border-radius: 8.61px;
    justify-content: space-around;
}

.center .sign-up-description div p:first-child {
    color: #1D1E2C;
    text-transform: uppercase;
    line-height: 1.3;
    font-weight: 900;
    font-size: max(14px, min(3vw, 22px));
}

.center .sign-up-description > div p:last-child {
    color: #000000;
    font-size: max(12px, min(3vw, 15px));
    font-weight: normal;
    margin-top: 5px;
}

@media ( max-width: 599px ) {
    .sign-up .center > div:first-child p.sign-up-text {
        margin-bottom: 25px;
    }
}

@media (max-width: 767px) and (orientation: landscape) {
    .sign-up .center > div:last-child {
        width: 100%;
    }
}

@media ( min-width: 599.99px ) {
    .sign-up h4 {
        margin: 38px 0px 28px 0px;
    }

    .sign-up {
        padding: 49px;
    }

    .sign-up .auth-content {
        margin-top: -2.5rem;
    }

    .center .sign-up-description {
        margin-top: 75px;
    }

    .sign-up .center > div:first-child {
        width: 80%;
        max-width: 559px
    }

    .sign-up > div > p {
        max-width: 400px;
    }

    .sign-up .sign-up-text {
        margin: 38px 0px;
    }
    
    .sign-up-description {
        max-width: 573px;
    }
}

</style>