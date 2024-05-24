<template>
    <section class="faq">
        <h4>Dúvidas frequentes</h4>
        <p>Conheça mais sobre o Flip.net</p>
        <q-list dark padding bordered class="rounded-borders" style="max-width: 328px">
            <q-expansion-item v-for="( item, index ) in faq"
            group="somegroup" :label="item.question" :key="index"
            >
              <q-card>
                <q-card-section v-text=item.answer />
              </q-card>
            </q-expansion-item>
          </q-list>
    </section>
</template>
<script setup>
    // import divulgationListMobile from '../components/divulgationListMobile.vue';

    const faq = [
        {
            question: 'O que é o Flip.net?',
            answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
        },
        {
            question: 'Qual é o custo para ter uma loja?',
            answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
        },
        {
            question: 'Quantas marcas posso vender?',
            answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
        },
        {
            question: 'Posso escolher quais produtos desejo vender?',
            answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
        },
        {
            question: 'Posso incluir nas lojas produtos de fora da plataforma?',
            answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
        },
        {
            question: 'Qual a data de pagamento das comissões?',
            answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
        },
        {
            question: 'Como faço para acompanhar minhas vendas e comissões?',
            answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
        },
        {
            question: 'Como resgato minhas comissões?',
            answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
        },
        {
            question: 'Fiz uma venda e o painel de controle não calculou a comissão, por quê?',
            answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
        },
        {
            question: 'Qual é o percentual de comissão da venda?',
            answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
        },
        {
            question: 'Os treinamentos são gratuitos?',
            answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
        },
        {
            question: 'Onde posso realizar a divulgação da minha loja?',
            answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
        },
        {
            question: 'Preciso ter estoque para começar a vender?',
            answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
        },
        {
            question: 'Tenho uma empresa, como posso me tornar parceiro do Flip.net?',
            answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
        },
    ]
</script>
<style>
    .faq {
        margin-top: 35px;
    }

    .faq h4 {
        font-size: max(28px, min(5vw, 32px));
        font-weight: 600;
    }

    .faq p {
        font-size: 15px;
        color: #000;
        margin: 15px 0px 10px 0px;
    }

    .q-expansion-item__container {
        border: 1px solid #CBCBCB;
        border-radius: 8px;
        padding: 5px 0px;
        margin-bottom: 20px;
    }

    .q-item__label {
        font-weight: 600;
        color: #000;
    }

    .q-item__section--side > .q-icon {
        color: var(--flip-color-primary)
    }

    .q-card__section--vert {
        color: #000;
    }

    .q-list {
        max-width: 100% !important;
    }

    @media ( min-width: 599.99px ) {
        .faq {
            margin-top: 100px;
        } 
        
        .q-expansion-item__container {
            padding: 5px 15px !important;
        }    
    }
</style>