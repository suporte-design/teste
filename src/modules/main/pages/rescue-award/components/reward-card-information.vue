<template>
  <div class="card-information-rescue-award">
    <div class="row justify-start items-center line-top">
      <div class="row justify-start items-center" style="width: 3.5rem; height: 3rem; border-bottom: 1px solid #81A1E7">
        <img src="../assets/icons/present-icon.svg" alt="" />
      </div>
      <span style="font-size: 1rem; margin-left: 1rem">SALDO DE </span><span><strong style="font-size: 1.3rem; margin-left: 0.5rem"> {{ value }}</strong></span>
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
.text-information {
  width: 90%;
  display: block;
  font-size: 0.9rem;
  margin: 1rem auto;
}

.line-top {
  width: 95%;
  height: 50px;
  margin: 0 auto 2rem;
}

.card-information-rescue-award {
  width: 90%;
  margin: 0 auto;
  padding: 1rem 0;
  background-color: #fff;
}

@media (min-width: 1200px) {
  .line-top {
    width: 95%;
    height: 50px;
    margin: 0 auto 2rem;
  }

  .card-information-rescue-award {
    padding: 0.3rem 0;
  }
}
</style>
