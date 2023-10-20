<template>
  <div>
    <div class="column items-center">
      <avatar class="q-mb-sm" />
      <div class="text-h5 q-mb-sm">Olá Alex, Seja bem vindx</div>
      <div class="text-h4 text-weight-thin">
        Gerencie sua conta, senhas, e informações basicas
      </div>
    </div>
    <div class="row justify-between q-mt-lg">
      <div class="column q-mt-lg row-1-2 ju">
        <div class="q-mb-sm q-mt-lg row items-center">
          <span class="text-h4 text-weight-thin q-mr-lg"
            >Conta & Segurança</span
          >
          <div class="custom-separator q-mt-sm"></div>
        </div>
        <q-list class="q-mt-lg">
          <q-item
            :to="{ name: 'account.change-password' }"
            style="max-width: 420px"
            clickable
            v-ripple
          >
            <q-item-label class="text-h6 text-item">Alterar senha</q-item-label>
          </q-item>
          <q-item
            :to="{ name: 'account.contact-details' }"
            style="max-width: 420px"
            clickable
            v-ripple
          >
            <q-item-label class="text-h6 text-item">Mudar E-mail</q-item-label>
          </q-item>
          <q-item
            :to="{ name: 'account.disable-account' }"
            style="max-width: 420px"
            clickable
            v-ripple
          >
            <q-item-label class="text-h6 text-item text-negative"
              >Desativar conta</q-item-label
            >
          </q-item>
        </q-list>
      </div>
      <div class="column q-mt-lg row-1-2">
        <div class="q-mb-sm q-mt-lg row items-center">
          <span class="text-h4 text-weight-thin q-mr-lg"
            >Informações pessoais</span
          >
          <div class="custom-separator q-mt-sm"></div>
        </div>
        <q-list class="q-mt-lg">
          <q-item style="max-width: 420px" clickable v-ripple>
            <q-item-label class="text-h6 text-item"
              >Alterar foto de perfil</q-item-label
            >
          </q-item>
          <q-item style="max-width: 420px" clickable v-ripple>
            <q-item-label class="text-h6 text-item">Editar conta</q-item-label>
          </q-item>
          <q-item style="max-width: 420px" clickable v-ripple>
            <q-item-label class="text-h6 text-item"
              >Editar dados bancários</q-item-label
            >
          </q-item>
        </q-list>
      </div>
    </div>
  </div>
</template>

<script>
import Avatar from "@/modules/main/components/avatar";

export default {
  name: "index",

  components: { Avatar },
};
</script>

<style lang="scss" scoped>
.custom-separator {
  height: 1px;
  background-color: #c7c7c7;
  flex: 1;
}
.text-h6.text-item {
  opacity: 0.8;
  font-weight: 400;
  color: #2aa7ff;
}
.text-h6.text-item:hover {
  opacity: 1;
}
.row-1-2 {
  width: 45%;
}
.mobile .row-1-2 {
  width: 100%;
}
.mobile .text-h6.text-item {
  font-size: 1em;
}
.mobile .text-h4 {
  font-size: 1.2em;
}
.mobile .text-h5 {
  font-size: 1.1em;
}
</style>
