cc<template>
  <div class="default-shadow default-rounded bg-white">
    <div class="column items-center q-pa-sm">
      <avatar class="q-mb-sm" size="100px" />
      <upload-photo />
      <q-list bordered>
        <q-item-label header class="text-weight-medium">Ações</q-item-label>
        <q-item clickable :to="{ name: 'account.change-email' }">
          <q-item-section avatar>
            <q-icon color="indigo-9" name="email" />
          </q-item-section>
          <q-item-section>Alterar E-mail</q-item-section>
          <q-item-section side>
            <q-item-label caption>Conta&Segurança</q-item-label>
          </q-item-section>
        </q-item>
        <q-separator spaced inset="item" />
        <q-item clickable :to="{ name: 'account.change-password' }">
          <q-item-section avatar>
            <q-icon color="indigo-9" name="lock" />
          </q-item-section>
          <q-item-section>Alterar Senha</q-item-section>
          <q-item-section side>
            <q-item-label caption>Conta&Segurança</q-item-label>
          </q-item-section>
        </q-item>
        <q-separator spaced inset="item" />
        <q-item clickable :to="{ name: 'account.personal-info' }">
          <q-item-section avatar>
            <q-icon color="indigo-9" name="face" />
          </q-item-section>
          <q-item-section>Meus Dados</q-item-section>
          <q-item-section side>
            <q-item-label caption>Informações pessoais</q-item-label>
          </q-item-section>
        </q-item>
        <q-separator spaced inset="item" />
        <q-item clickable :to="{ name: 'account.address' }">
          <q-item-section avatar>
            <q-icon color="indigo-9" name="streetview" />
          </q-item-section>
          <q-item-section>Endereço</q-item-section>
          <q-item-section side>
            <q-item-label caption>Informações pessoais</q-item-label>
          </q-item-section>
        </q-item>
        <div v-if="getExternalKey(me_store_params) != 'NONE'">
        <q-separator spaced inset="item" />
        <q-item clickable :to="{ name: 'account.bank-account' }">
          <q-item-section avatar>
            <q-icon color="indigo-9" name="account_balance" />
          </q-item-section>
          <q-item-section>Dados Bancários</q-item-section>
          <q-item-section side>
            <q-item-label caption>Contas&Pagamentos</q-item-label>
          </q-item-section>
        </q-item></div>
        <q-separator spaced inset="item" />
        <q-item clickable :to="{ name: 'account.social-account' }">
          <q-item-section avatar>
            <q-icon color="indigo-9" name="share" />
          </q-item-section>
          <q-item-section>Redes Sociais</q-item-section>
          <q-item-section side>
            <q-item-label caption>Compartilhados</q-item-label>
          </q-item-section>
        </q-item>
        <q-separator spaced inset="item" />
        <q-item
          v-if="!slugReadyOnly"
          clickable
          :to="{ name: 'account.change-space' }"
        >
          <q-item-section avatar>
            <q-icon color="indigo-9" name="store" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Meu Espaço</q-item-label>
            <q-item-label caption lines="2">
              Altere o nome de seu espaço
            </q-item-label>
          </q-item-section>
          <q-item-section side>
            <q-item-label caption>Loja</q-item-label>
          </q-item-section>
        </q-item>
        <div v-if="getUserDocuments.length">
        <q-separator spaced inset="item" />
        
                <q-item
                
          
          clickable
          :to="{ name: 'account.my-documents' }"
        >
          <q-item-section avatar>
            <q-icon color="indigo-9" name="description" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Meus Docs</q-item-label>
            <q-item-label caption lines="2">
              Visualize seus documentos
            </q-item-label>
          </q-item-section>
          <q-item-section side>
            <q-item-label caption>Documentos</q-item-label>
          </q-item-section>
        </q-item></div>
        <q-separator spaced inset="item" />
        <q-item clickable :to="{ name: 'account.disable-account' }">
          <q-item-section avatar>
            <q-icon color="red" name="public_off" />
          </q-item-section>
          <q-item-section>
            <q-item-label class="text-negative">Desativar Conta</q-item-label>
            <q-item-label
              class="text-justify"
              caption
              :style="{ 'max-width': '200px' }"
            >
              Novas vendas na sua loja não irão mais gerar bonicações e você não
              será mais pago por elas
            </q-item-label>
          </q-item-section>
          <q-item-section side>
            <q-item-label caption>Conta&Segurança</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </div>
  </div>
</template>

<script>
import UploadPhoto from "@/modules/main/pages/account/components/uploadPhoto";
import { useGetters, useActions } from "vuex-composition-helpers";
import Avatar from "@/modules/main/components/avatar";
import { onMounted } from "vue";


export default {
  name: "ProfileInfo",

  components: { UploadPhoto, Avatar },

  setup() {
    const { slugReadyOnly } = useGetters({
      slugReadyOnly: "partner/getSlugIsReadyOnly",
    });
        const { fetchParametersByKeys,fetchUserDocs } = useActions({
      fetchParametersByKeys: "me_store/fetchParametersByKeys",
      fetchUserDocs: "account/fetchUserDocs"
    });
        const { me_store_params,getUserDocuments } = useGetters({
        me_store_params: "me_store/getMeStoreParams",
        getUserDocuments:"account/getUserDocuments"
      });
    onMounted(() => {
      fetchParametersByKeys({
        keys: ["payment_method"],
      });
      fetchUserDocs()
    });
        const getExternalKey = (obj) => {
      if (obj.payment_method) return obj.payment_method.value;
    };


    return {
      slugReadyOnly,
      getExternalKey,
      me_store_params,
      getUserDocuments
    };
  },
};
</script>
