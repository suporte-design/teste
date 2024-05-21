<template>
    <section class="sign-up text-white">
        <div>
             <p>Simples e fácil</p>
             <h4>Divulgue marcas e tenha uma renda extra</h4>
             <p class="gt-xs sign-up-text">
                 Faça parte do <strong>Flip.net</strong> e receba comissões que podem ultrapassar 
                 <strong>10.000 reais mensais.</strong>
             </p>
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
   
     </section>
</template>
<script setup>
  
</script>
<style scoped>
.sign-up {
    background-image: url('../../assets/background-blog-lp.png');
    background-size: cover;
    background-repeat: no-repeat;
    border-radius: 18px;
    max-width: 1167px;
    padding: 49px 19px 30px 19px;
    position: relative;
    display: flex;
}

.sign-up div p {
    font-size: max(20px, min(4vw, 23px));
    font-weight: 300;
    color: #FFFDFD;
}

.sign-up h4 {
    margin: 38px 0px 28px 0px;
    font-size: max(36.98px, min(5vw, 62px));
    font-weight: bold;
    color: #FFFCFC;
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
    background: linear-gradient(90deg, rgba(211,105,168,1) 14%, rgba(113,147,185,1) 63%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    text-transform: uppercase;
    font-weight: 900;
    font-size: max(14px, min(3vw, 22px));
}

.sign-up-description > div p:last-child {
    color: #000000;
    font-size: max(12px, min(3vw, 15px));
    font-weight: normal;
}

@media ( min-width: 599.99px ) {
    .sign-up {
        padding: 49px;
        border-radius: 32px;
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
        max-width: 573px;
    }
}

</style>