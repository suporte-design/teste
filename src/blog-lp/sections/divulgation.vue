<template>
    <section class="divulgation">
        <h4>Não se preocupe com a divulgação, <span>nós te ajudamos</span></h4>
        <div class="list">
            <component v-if="isMobile" :is="divulgationListMobile" :list="listAccordions" />
            <component v-else :is="divulgationListDesktop" :list="listAccordions" />
        </div>
    </section>
</template>
<script setup>
// import revendedor from '@/blog-lp/assets/professionals/empreendedor.png'
// import afiliado from '@/blog-lp/assets/professionals/afiliado.png'
import empreendedor from '@/blog-lp/assets/professionals/empreendedor.webp'
import revendedor from '@/blog-lp/assets/professionals/revendedor.webp'
import afiliado from '@/blog-lp/assets/professionals/afiliado.webp'
import criadorDeConteudo from '@/blog-lp/assets/professionals/criador-de-conteudo.webp'
import influenciador from '@/blog-lp/assets/professionals/influenciador.webp'
import profissionalLiberal from '@/blog-lp/assets/professionals/profissional-liberal.webp'
import { useQuasar } from 'quasar';
import { defineAsyncComponent, computed } from 'vue'

const divulgationListMobile = defineAsyncComponent(() => import('../components/divulgationListMobile.vue'))
const divulgationListDesktop = defineAsyncComponent(() => import('../components/divulgationListDesktop.vue'))

const $q = useQuasar();

const isMobile = computed(() => {
    return $q.screen.xs
})

const listAccordions = [
    {
        title: 'Revendedor',
        summary: "São empresas ou profissionais que revendem os produtos ou serviços da Flip.net para seus próprios clientes. Possuem uma rede de contatos estabelecida e expertise em vendas, o que os torna parceiros estratégicos para a expansão da base de clientes da Flip.net.",
        opened: true,
        img: revendedor
    },
    {
        title: 'Empreendedor',
        summary: "São indivíduos que buscam oportunidades de negócio e crescimento através da plataforma Flip.net. Podem utilizar a plataforma para criar suas próprias campanhas de marketing de influenciador, oferecer serviços de gerenciamento de campanhas ou revender os produtos e serviços da Flip.net.",
        img: empreendedor
    },
    {
        title: 'Afiliado',
        summary: "São indivíduos ou empresas que promovem os produtos ou serviços da Flip.net em troca de uma comissão por cada venda realizada através de seu link de afiliado. Possuem um público engajado e expertise em marketing digital, o que os torna parceiros valiosos para a geração de leads e vendas.",
        img: afiliado
    },
    {
        title: 'Criador de conteúdo',
        summary: "São profissionais que produzem conteúdo original e de alta qualidade em diversas plataformas, como YouTube, Instagram, TikTok, blogs e podcasts. Possuem um público engajado e segmentado, o que os torna parceiros valiosos para marcas que desejam alcançar nichos específicos.",
        img: criadorDeConteudo
    },
    {
        title: 'Influenciador',
        summary: "São indivíduos com grande poder de influência sobre seu público, geralmente em decorrência de sua expertise, carisma ou popularidade em redes sociais. Possuem a capacidade de gerar engajamento e conversões para as marcas com as quais se associam.",
        img: influenciador
    },
    {
        title: 'Profissionais liberais',
        summary: "Profissionais liberais oferecem serviços para outros colegas e pequenas empresas. Utilizam a plataforma Flip.net para encontrar colaboradores, gerenciar estratégias e medir resultados e realizar suas vendas.",
        img: profissionalLiberal
    },
]

</script>
<style scoped>
.divulgation {
    margin-top: 51px;
}

.divulgation h4 {
    font-weight: 700;
    text-align: center;
    max-width: 90%;
    line-height: 1.5;
    margin: 0 auto;
    font-size: max(20px, min(5vw, 32px));
    font-weight: 600;
}

.divulgation h4 span {
    border-bottom: 2px solid var(--flip-color-primary);
    color: var(--flip-color-primary);
    font-weight: 700;
}

.divulgation .list {
    margin-top: 52px;
}

@media (min-width: 599.99px) {
    .divulgation {
        margin-top: 120px;
    }
}
</style>