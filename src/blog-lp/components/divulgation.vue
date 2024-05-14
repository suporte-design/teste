<template>
    <section class="divulgation">
        <h4>Não se preocupe com a divulgação, <span>nós te ajudamos</span></h4>
        <!-- <div class="list-divulgation">
            <details>
                <summary class="item-active">
                    <span>Revendedor</span>
                </summary>
                <div class="content">
                    <h2>Revendedor</h2>
                    <p>
                        São empresas ou profissionais que revendem os produtos ou serviços da Flip.net para seus próprios 
                        clientes. Possuem uma rede de contatos estabelecida e expertise em vendas, o que os 
                        torna parceiros estratégicos para a expansão da base de clientes da Flip.net.
                    </p>
                </div>
            </details>
        </div> -->
    </section>
</template>
<style scoped>
.divulgation {
    margin-top: 51px;
}

.divulgation h4 {
    font-weight: 700;
    text-align: center;
    max-width: 90%;
    margin: 0 auto;
    font-size: max(20px, min(2vw, 32px));
    font-weight: 600;
}

.divulgation h4 span {
    border-bottom: 2px solid var(--flip-color-primary);
    color: var(--flip-color-primary);
    font-weight: 700;
}

.divulgation .list-divulgation {
    margin: 45px 20px;
}

.divulgation .list-divulgation summary.item-active {
    background-color: var(--flip-color-primary);
    color: #fff;
    border-radius: 2.5rem;
    height: 70px;
    display: flex;
    align-items: center;
    padding-left: 30px;
}

summary {
    outline: none !important;
}

details {
    display: flex !important;
    flex-direction: column;
}

.divulgation .list-divulgation summary {
    cursor: pointer;
}

.divulgation .list-divulgation summary.item-active span {
    font-size: max(16px, min(2vw, 19px));
}

.divulgation .list-divulgation details h2 {
    font-size: max(20px, min(2vw, 21px));
    font-weight: 500;
}

.divulgation .list-divulgation details p {
    color: #667082;
}

.divulgation .list-divulgation .content {
    margin-top: 16px;
    border-radius: 8px;
    border: 1px solid #F2F3F4;
    padding: 15px 35px;
}

.divulgation .list-divulgation .content p {
    font-size: max(16px, min(2vw, 19px));
}


@media (min-width: 599.99px) {
    .divulgation {
        margin-top: 120px;
    }

    .divulgation summary {
        float: left; /* Alinhar à esquerda */
        clear: both; /* Limpar floats */
    }


}
</style>