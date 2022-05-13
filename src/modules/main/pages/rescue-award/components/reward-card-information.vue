<template>
  <div class="card-information-rescue-award">
    <div class="row justify-start items-center line-top">
      <div class="container-img row justify-start items-center">
        <img src="../assets/icons/present-icon.svg" alt="" />
      </div>
      <span class="title-information">SALDO DE </span><span><strong class="value-information"> {{ value }}</strong></span>
    </div>
    <span class="text-information">- Já filtramos os vouchers até o limite do valor disponível;</span>
    <span class="text-information">- Leia atentamente as regras de cada parceiro antes de confirmar a solicitação do voucher;</span>
    <span class="text-information">- Reinicie a operação para solicitar um novo voucher caso o seu limite não seja totalmente usado;</span>
  </div>
</template>

<script>
export default {
  name: 'reward-card-information',
  props: {
    value: {
      required: true
    }
  }
}
</script>

<style lang="scss" scoped>
.title-information {
  font-size: 1rem;
  margin-left: 0.3rem;
}

.value-information {
  font-size: 1.1rem;
  margin-left: 0.2rem;
}

.text-information {
  width: 90%;
  display: block;
  font-size: 1rem;
  margin: 0.5rem auto;
}

.container-image {
  width: 1.3rem;
  height: 3rem;
  border-bottom: 1px solid #81A1E7;
}

.line-top {
  width: 95%;
  height: 50px;
  margin: 0 auto 0.5rem;
}

.card-information-rescue-award {
  width: 90%;
  margin: 0 auto;
  padding: 0.3rem 0;
  background-color: #fff;
}

@media (min-width: 1200px) {
  .title-information {
    font-size: 1rem;
    margin-left: 1rem;
  }

  .value-information {
    font-size: 1.3rem;
    margin-left: 0.5rem;
  }

  .line-top {
    width: 95%;
    height: 50px;
    margin: 0 auto 2rem;
  }

  .container-image {
    width: 3.5rem;
    height: 3rem;
    border-bottom: 1px solid #81A1E7;
  }

  .card-information-rescue-award {
    padding: 0.3rem 0;
    padding: 1rem 0;
  }
}
</style>
