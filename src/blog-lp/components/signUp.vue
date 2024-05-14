<template>
    <section class="sign-up text-white">
        <div>
             <p>Simples e fácil</p>
             <h4>Sua loja online em minutos:</h4>
             <p class="gt-xs sign-up-text">
                 Divulgue <strong>grandes marcas</strong> através do seu cupom ou link da loja e alcance mais vendas!
             </p>
             <div class="sign-up-description">
                 <div>
                     <p>+ DE 1K</p>
                     <p>De produtos</p>
                 </div>
                 <q-separator vertical class="q-mx-md"/>
                 <div>
                 <p>DIVERSIDADE</p>
                 <p>De marcas para se afiliar</p>
                 </div>
             </div>
        </div>
     </section>
</template>
<style scoped>
.sign-up {
    background-image: url('../../assets/background-blog-lp.png');
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center;
    border-radius: 24px;
    max-width: 1167px;
    max-height: 675px;
    padding: 49px 19px 30px 19px;
    position: relative;
}


.sign-up div p {
    font-size: max(20px, min(3.5vw, 25px));
    font-weight: 300;
}

.sign-up h4 {
    margin: 38px 0px 28px 0px;
    font-size: max(36.98px, min(5vw, 65px));
    font-weight: bold;
    line-height: 1.2;
}

.sign-up-description {
    display: flex;
    padding: 10.76px 16.13px;
    align-items: center;
    background-color: #fff;
    border-radius: 8.61px;
    justify-content: space-around;
}

.sign-up-description div p:first-child {
    color: var(--flip-color-primary);
    font-weight: 900;
    font-size: min(17.46px, max(2vw, 22px));
}

.sign-up-description > div p:last-child {
    color: #000;
    font-size: min(12px, max(2vw, 16.79px));
    font-weight: normal;
}

@media ( min-width: 599.99px ) {
    .sign-up {
        padding: 49px;
    }

    .sign-up > div {
        width: 80%;
        max-width: 559px;
    }

    .sign-up > div > p {
        max-width: 400px;
    }

    .sign-up .sign-up-text {
        margin: 38px 0px;
    }
    
    .sign-up-description {
        max-width: 427px;
    }
}

</style>