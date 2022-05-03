<template>
  <div style="width: 100%">
    <q-dialog v-model="dialog">
      <q-card>
        <q-card-section class="row justify-center">
          <q-img :src="item.image"></q-img>
        </q-card-section>

        <q-card-section class="q-pt-none q-mb-lg column items-center">
          <p>Giftcard será enviado para seu e-mail de cadastro</p>
          <p><strong>{{ emailHidden }}</strong></p>
          <q-input  filled label="Email" dense v-model="email" lazy-rules :style="{width: '300px'}" />
          <div v-show="emailWrong" class="q-mt-sm row justify-center">
            <div class="text-red-7">
              <div role="alert">Email não confere!</div>
            </div>
          </div>
        </q-card-section>
        <ul class="q-mb-lg">
          <li>Você não conseguirá desfazer essa ação, após clicar no Enviar</li>
          <li>O vale presente será enviado para o email cadastral.<br>
            <strong>Qualquer um com acesso ao seu e-mail, poderá usar o seu voucher</strong>.</li>
          <li>Garanta que o email está correto e somente você tem acesso à sua caixa postal</li>
          <li>Mantenha o código do seu vale presente privado, não compartilhe com terceiros</li>
        </ul>
        <q-card-section class="q-pt-none column items-center q-mb-lg q-mt-lg">
          <p>Digite " Aceito "</p>
          <q-input filled label="'Aceito'" dense v-model="confirm" lazy-rules :style="{width: '300px'}" />
          <div v-show="confirmWrong" class="q-mt-sm row justify-center">
            <div class="text-red-7">
              <div role="alert">O termo 'Aceito' não está digitado corretamente!</div>
            </div>
          </div>
        </q-card-section>
        <q-card-actions align="center" class="text-primary">
          <q-btn color="dark" label="Enviar" @click="onButtonClick" />
          <q-btn color="dark" label="Cancelar" v-close-popup />
        </q-card-actions>
      </q-card>
    </q-dialog>
    <v-card
      :title="item.fornecedor_nome"
      :img="(JSON.parse(item.imagens)).g"
      :description="item.descricao"
      titleButton="SELECIONE"
      :value="toMoneyLabel(parseInt(item.preco))"
      v-on:openModal="openModal"
    >
    </v-card>
    <!--<q-card style="width: 100%; height: 300px;">
      <q-card-section>
        <span>{{ item.fornecedor_nome }}</span>
      </q-card-section>
    </q-card>-->
  </div>
  <!--<div class="reward-more-item default-rounded" style="overflow-x: scroll">
    <p class="title">{{ item.fornecedor_nome }}</p>
    <q-img :src="(JSON.parse(item.imagens)).g" />
    <p class="price text-subtitle1"><span>Valor:</span><span> {{ toMoneyLabel(parseInt(item.preco)) }}</span></p>
    <p class="tax text-subtitle1" v-if="false"><span>Taxa:</span> <span>R$ 30,00</span></p>
    <q-btn @click="openModal" color="white" label="Selecione" flat style="border-radius: 0 0 8px 8px" />
  </div>-->
</template>
<script>
import VCard from '../../../components/v-card'
import { toMoneyLabel } from "@/shared/helpers/numbersManipulation";
import {ref} from "vue";
import {createNamespacedHelpers} from "vuex-composition-helpers";
const {useGetters} = createNamespacedHelpers('auth')

export default {
  props: {
    item: {
      type: Object,
      required: true
    },
    option: {
      type: Object,
      required: true
    }
  },
  components: {
    VCard
  },
  setup (props, root) {
    const dialog = ref(false),
        email = ref(''),
        emailWrong = ref(false),
        confirmWrong = ref(false),
        confirm = ref(''),
        {emailHidden, userEmail} = useGetters({
          emailHidden: 'userEmailHidden',
          userEmail: 'userEmail'
        })

    function openModal() {
      dialog.value = true
    }

    function onButtonClick()
    {
      emailWrong.value = false
      confirmWrong.value = false

      if(email.value === userEmail.value && confirm.value.toLowerCase() === 'aceito'){
        root.emit('selected', {...props.item})
      } else {
        if(email.value !== userEmail.value){
          emailWrong.value = true
        }
        if(confirm.value.toLowerCase() !== 'aceito'){
          confirmWrong.value = true
        }
      }
    }



    return {
      openModal,
      onButtonClick,
      emailWrong,
      confirmWrong,
      dialog,
      userEmail,
      confirm,
      email,
      emailHidden,
      toMoneyLabel
    }
  },
}
</script>
<style lang="scss" scoped>
.q-img{
  max-width: 120px;
}
.reward-more-item{
  width: 100%;
  overflow: hidden;
  padding: 0;
  background: white;
  margin: 10px;
  text-align: center;
  box-shadow: 0 0 1px 0px #dadada;
  .title{
    font-weight: 500;
    color: #3b3b3b;
    margin-top: 10px;
    margin-bottom: 5px;
  }
  .price{
    margin-top: 5px;
    font-size: .9em;
    color: #3b3b3b;
    margin-bottom: 0;;
  }
  .tax{
    font-size: .8em;
    margin-bottom: 10px;
    color: #707070;
  }
  button{
    width: 100%;
    background: #767676;
    border-radius: 0;
    transition: .5s all linear;
    &:hover{
      background: #3b3b3b;
    }
  }

}

@media (min-width: 1000px) {
  .reward-more-item {
    width: 40%;
  }
}
</style>
