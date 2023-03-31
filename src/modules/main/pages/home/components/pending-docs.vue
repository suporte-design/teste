<template>
  <div class="q-mt-md bg-red-4 text-white">
    <q-circular-progress
      show-value
      size="45px"
      :value="50"
      font-size="10px"
      :thickness="0.29"
      color="green-5"
      track-color="red-4"
      class="q-ma-sm"
    >
      {{ "50" }}%
    </q-circular-progress>
    <span
      >{{ $t("dashboard.pending_docs") }}
      <a
        href="#"
        class="show-link"
        @click="openModal()"
        v-html="$t('dashboard.click_to_Show')"
    /></span>
  </div>
  <docs-pend-component
    v-model="showModal"
    :docs_pend="docs"
    :label="'dashboard.pending_docs_message'"
  />
</template>

<script>
3;
import docsPendComponent from "../../rescue-award/components/docsPendComponent";
import { ref } from "vue";

export default {
  name: "PendingDocs",

  components: {
    docsPendComponent,
  },

  setup() {
    const showModal = ref(false);

    const docs = [
      {
        required_field: "sexo",
        description: "Sexo",
        message: "O campo sexo é obrigatório",
      },
      {
        required_field: "end_cep",
        description: "CEP",
        message: "The end cep field is required.",
      },
      {
        required_field: "end_rua",
        description: "Rua (Endereço)",
        message: "The end rua field is required.",
      },
      {
        required_field: "end_numero",
        description: "Número (Endereço)",
        message: "The end numero field is required.",
      },
      {
        required_field: "end_bairro",
        description: "Bairro(Endereço)",
        message: "The end bairro field is required.",
      },
      {
        required_field: "end_cidade",
        description: "Cidade(Endereço)",
        message: "The end cidade field is required.",
      },
      {
        required_field: "end_uf",
        description: "Estado(Endereço)",
        message: "O campo UF deve ser preenchido",
      },
    ];

    return {
      docs,
      showModal,
      openModal: () => (showModal.value = true),
    };
  },
};
</script>

<style lang="scss" scoped>
.show-link {
  color: #fff;
  font-weight: 700;
}
.show-link:hover {
  color: #163add;
  transition: 0.4s;
}
</style>
