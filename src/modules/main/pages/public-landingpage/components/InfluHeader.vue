<template>
  <div class="header-margin row">
    <div class="col-12 col-md-9">
      <q-item>
        <q-item-section avatar>
          <q-avatar class="avatar">
            <img
              :src="ecommData.partner_photo"
              :alt="ecommData.highlight_text"
            />
          </q-avatar>
        </q-item-section>

        <q-item-section>
          <q-item-label class="influ-header-inner">
            <span>Boas Vindas!</span>
            <div class="influ-name" v-text="ecommData.highlight_text" />
          </q-item-label>
          <q-item-label caption class="q-mt-lg description">{{
            ecommData.highlight_description
          }}</q-item-label>
        </q-item-section>
      </q-item>
    </div>
    <div class="col-12 col-md-3 text-center">
      <div class="action-buttons" style="display: flex">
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
            class="q-mt-xs full-width btn-voucher"
            @click="copyLink(ecommCustomization.voucher.number)"
          >
              <q-icon class="q-ml-sm" name="content_copy" size="1.3rem" />
          </q-btn>
        </div>
        <div v-else v-html="$t('landing_page.shareWithFriends')" />
        <q-btn
          flat
          class="q-mt-xs full-width btn-share"
          @click="share"
        >
          <q-icon name="share" size="1rem" />
        </q-btn>
      </div>
    </div>
  </div>
</template>

<script setup>
// import { getCustomLayoutLP } from "@/shared/helpers/customLayoutHelper";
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
  navigator.share({
    url: `${window.location.href}`,
  });
};

// const layout = ref(getCustomLayoutLP("_LP"));

function copyLink(link) {
  if (!link) {
    notifyError("Nenhum link cupom para cópia.");
    return;
  }

  navigator.clipboard
    .writeText(link)
    .then(() => notifySuccess("Cupom copiado com sucesso!"))
    .catch(() => notifyError("Erro ao copiar o cupom."));
}
</script>

<style lang="scss" scoped>
.avatar {
  width: 60px;
  height: 60px;
}

.avatar img {
  border: 3px solid var(--primary-custom-color);
}

.header-margin {
  background: #f4f4f4;
  display: flex;
  align-items: center;
  padding: 0.5rem 35px;
}

.header-margin > div:last-child {
  margin-top: 7px
}

.q-item {
  padding: 8px 0px;
}

.influ-header-inner {
  display: grid;
  gap: 5px;
  align-items: center;
}

.influ-name {
  font-size: clamp(14px, 4vw, 22px);
  font-weight: 500 !important;
}

.description {
  margin-top: 0.5rem;
  font-size: clamp(11px, 3.5, 14px);
  display: none;
}

.action-buttons {
  display: flex;
  align-items: center;
  gap: 10px;
}

.action-buttons > div:first-child {
  font-size: 12px;
}

.action-buttons > div:first-child span {
  white-space: nowrap;
}

.btn-voucher :deep(.q-btn__content span) {
  font-size: 12px
}

.btn-voucher::before {
  border: 1px dashed;
}

.btn-share {
  background-color: var(--primary-custom-color);
  color: #fff;
  align-self: end;
  width: fit-content !important;
}

.btn-share:hover {
  opacity: 0.85
}

@media ( max-width: 639px ) {
  .action-buttons {
    justify-content: center;
  }

  .description {
    line-height: 1.3;
    -webkit-line-clamp: 2;
    text-overflow: ellipsis;
    height: calc(2* 1.35em);
    -webkit-box-orient: vertical;
    overflow: hidden;
    min-height: 2rem;
  }
}

@media screen and (min-width: 640px) {
  .avatar {
    width: 100px;
    height: 100px;
  }

  .header-margin {
    padding: 0.5rem 60px;
  }
}
</style>
