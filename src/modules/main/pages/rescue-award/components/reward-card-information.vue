<template>
  <div class="q-pa-sm">
    <span class="text-information"
      >- Já filtramos os vouchers até o limite do valor disponível;</span
    >
    <span class="text-information"
      >- Leia atentamente as regras de cada parceiro antes de confirmar a
      solicitação do voucher;</span
    >
    <span class="text-information"
      >- Reinicie a operação para solicitar um novo voucher caso o seu limite
      não seja totalmente usado;</span
    >
  </div>
</template>

<script>
export default {
  name: "reward-card-information",
};
</script>

<style lang="scss" scoped>
.text-information {
  display: block;
  font-size: 0.9rem;
  margin: 0.5rem auto;
}
</style>
