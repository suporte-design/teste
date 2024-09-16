<template>
  <div class="header-margin row">
    <div class="col-12 col-md-9">
      <q-item>
        <q-item-section avatar>
          <q-avatar class="avatar">
            <img :src="ecommData.partner_photo" :alt="ecommData.partner.nome" />
          </q-avatar>
        </q-item-section>

        <q-item-section>
          <q-item-label
            ><span class="text-uppercase"
              ><b>Boas Vindas!</b> Essa é a loja do(a):</span
            >
            <div class="influ-name q-mt-sm q-mb-md">
              <b>{{ ecommData.partner.nome }}</b>
            </div>
          </q-item-label>
          <q-item-label caption class="q-mt-lg description">{{
            ecommData.highlight_description
          }}</q-item-label>
        </q-item-section>
      </q-item>
    </div>
    <div class="col-12 col-md-3 text-center">
      <div class="q-mt-lg">
        <div
          v-if="
            ecommCustomization.voucher &&
            Object.keys(ecommCustomization.voucher).length
          "
        >
          <span
            v-html="
              $t('landing_page.voucher', {
                number: ecommCustomization.voucher.discount,
                type:
                  ecommCustomization.voucher.type_discount == 'percent'
                    ? '%'
                    : 'R$',
              })
            "
          />
          <q-btn
            outline
            :label="ecommCustomization.voucher.number"
            icon-right="content_copy"
            class="q-mt-xs full-width"
            @click="copyLink(ecommCustomization.voucher.number)"
          />
        </div>
        <div v-else v-html="$t('landing_page.shareWithFriends')" />
        <q-btn
          :label="$t('global.share')"
          color="black"
          icon-right="share"
          class="q-mt-xs full-width"
          @click="share"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { notifyError, notifySuccess } from "@/shared/helpers/notify";
import { defineProps } from "vue";

defineProps({
  ecommData: {
    type: Object,
    required: true,
  },
  ecommCustomization: {
    type: Object,
    required: true,
  },
});

const share = () => {
  navigator
    .share({
      url: `${window.location.href}`,
    })
    .catch((error) => {
      console.log("Erro ao compartilhar:", error);
    });
};

function copyLink(link) {
  if (!link) {
    console.error("Nenhum link cupom para cópia.");
    notifyError("Nenhum link cupom para cópia.");
    return;
  }

  // Usando a API Clipboard para copiar o texto
  navigator.clipboard
    .writeText(link)
    .then(() => {
      notifySuccess("Cupom copiado com sucesso!");
    })
    .catch((err) => {
      console.error("Erro ao copiar o cupom:", err);
      notifyError("Erro ao copiar o cupom.");
    });
}
</script>

<style lang="scss" scoped>
.avatar {
  width: 140px;
  height: 140px;

  img {
    border: 3px solid #3a3a3a;
  }
}

.header-margin {
  margin: 35px;
}

.influ-name {
  font-size: 20pt;
}

.description {
  font-size: 11pt;
}

@media screen and (max-width: 900px) {
  .avatar {
    width: 100px;
    height: 100px;

    img {
      border: 3px solid #3a3a3a;
    }
  }

  .influ-name {
    font-size: 12pt;
  }

  .header-margin {
    margin: 20px 0px 0px 0px;
  }

  .description {
    font-size: 10pt;
  }
}
</style>
