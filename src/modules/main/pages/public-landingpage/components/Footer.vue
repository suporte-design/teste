<template>
  <div class="row bg-grey-5">
    <!-- Esquerda: Imagem, título e ícones de redes sociais -->
    <div class="col-12 col-md-6 text-center text-md-left q-mt-lg">
      <img :src="company.logo" alt="Logo" class="footer-logo" />
      <p>{{ influ.highlight_text }}</p>
      <div v-if="removeLinkToStore(influ.social_networks).length">
        <div class="row justify-center justify-md-start">
          <img
            :src="n.png_black"
            alt="Logo"
            class="footer-logo"
            v-for="(n, i) in removeLinkToStore(influ.social_networks)"
            :key="i"
            @click="goTo(n.social_network)"
            style="cursor: pointer"
          />
        </div>
      </div>
    </div>

    <!-- Direita: Listagem de links divididos em grupos de 6 -->
    <div class="col-12 col-md-6 text-center text-md-right q-mt-lg row">
      <div
        v-for="(chunk, index) in chunkArray(prodsByCat, 6)"
        :key="index"
        class="col-6 col-md-6"
      >
        <ul class="footer-links">
          <li v-for="(prod, i) in chunk" :key="i">
            <q-btn flat :label="prod.title" @click="scrollTo(prod.title)" />
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from "vue";

defineProps({
  influ: {
    type: Object,
    required: true,
  },
  company: {
    type: Object,
    required: true,
  },
  prodsByCat: {
    type: Object,
    required: true,
  },
});

const goTo = (url) => {
  window.open(url, "_blank");
};

const scrollTo = (title) => {
  const element = document.getElementById(title);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  } else {
    console.warn(`Element with ID ${title} not found.`);
  }
};

const removeLinkToStore = (n) => {
  return n.filter((n) => n.network !== "link_to_store");
};

// Função para dividir o array em chunks de 6
const chunkArray = (array, size) => {
  const chunkedArr = [];
  for (let i = 0; i < array.length; i += size) {
    chunkedArr.push(array.slice(i, size + i));
  }
  return chunkedArr;
};
</script>

<style lang="scss" scoped>
.footer-logo {
  max-width: 150px;
}

.footer-links {
  list-style: none;
  padding: 0;
}

.footer-links li {
  margin-bottom: 10px;
}

@media (max-width: 600px) {
  .footer-logo {
    max-width: 120px;
  }

  .footer-links li {
    margin-bottom: 5px;
  }
}
</style>
