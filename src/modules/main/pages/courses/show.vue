<template>
<div class="row wrap-reverse default-card-border default-rounded bg-white q-pa-lg">
  <div class="col-lg-8 col-md-8 col-xs-12">
    <h5 class="text-weight-bold text-blue-grey-9 q-mb-md">Desafio Flip.Net</h5>
    <div class="row q-mb-md">
      <q-btn outline rounded class="q-mr-sm" color="dark" size=".8em" label="Moda" />
      <q-btn outline rounded class="q-mr-sm" color="dark" size=".8em" label="Casa" />
    </div>
    <p class="text-blue-grey-9 q-mb-md">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen boo</p>
    <div class="row q-mb-md">
      <q-btn round flat color="blue-grey-9" icon="fab fa-youtube" size="md" />
      <q-btn round flat color="blue-grey-9" icon="fab fa-tiktok" size="md" />
      <q-btn round flat color="blue-grey-9" icon="fab fa-vimeo" size="md" />
      <q-btn round flat color="blue-grey-9" icon="fab fa-instagram" size="md" />
    </div>
  </div>
  <div class="col-lg-4 col-md-4 col-xs-12 self-center">
    <q-img
        class="default-rounded"
        src="https://flipnet-assets.s3.sa-east-1.amazonaws.com/rewards/public/10755/AWD_222/AWD_222"
        :ratio="16/9"
    />
  </div>
</div>
  <div class="row q-mt-lg">
    <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12 default-card-border default-rounded bg-white q-pa-lg">
      <p class="text-weight-bold text-uppercase text-blue-grey-9 q-mb-md">Descritivo da misssão</p>
      <div class="content-description overflow-hidden" :style="{height: expand_description ? 'auto': '300px'}">
        Lorem Ipsum
        "Neque porro quisquam est qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit..."
        "There is no one who loves pain itself, who seeks after it and wants to have it, simply because it is pain..."


        What is Lorem Ipsum?
        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.

        Why do we use it?
        It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).


        Where does it come from?
        Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.

        The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested. Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation by H. Rackham.
      </div>
      <div class="full-width text-center" v-if="!expand_description">
        <q-btn flat :ripple="false" @click="expand_description = true" color="primary" :label="$t('global.show_more')" />
      </div>
    </div>
    <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12 self-stretch">
     <div class="default-card-border full-height default-rounded bg-white q-pa-lg"
          :class="{
            'q-ml-lg': !$q.platform.is.mobile,
            'q-mt-lg column reverse': $q.platform.is.mobile,
         }"
     >
       <q-btn
           class="default-rounded text-weight-regular full-width"
           unelevated
           color="dark"
           label="Liberar curso"
           :class="{
              'q-mb-lg': !$q.platform.is.mobile,
              'q-mt-lg column reverse': $q.platform.is.mobile,
            }"
       />
       <div class="column">
         <div class="points-to-win full-width row no-wrap text-red">
           <q-icon name="monetization_on" size="1.5em" class="q-pr-lg self-center" />
           <span class="text-weight-light">Ganhe até <b>300 pontos + variavél</b> ao completar o curso</span>
         </div>
         <p class="text-weight-bold q-mt-lg">
           Esta missão inclui:
         </p>
         <div class="row no-wrap text-grey-7 q-mt-md">
           <q-icon class="col-1 self-center" name="videocam" size="1.5em" />
           <div class="col-11">1 Video(s) / 4 Post(s)</div>
         </div>
         <div class="row no-wrap text-grey-7 q-mt-md">
           <q-icon class="col-1 self-center" name="calendar_today" size="1.5em" />
           <div class="col-11">1 Video(s) / 4 Post(s)</div>
         </div>
         <p class="text-weight-bold q-mt-lg">
           Pré-requisitos
         </p>
         <div class="row no-wrap text-grey-7 q-mt-md">
           <q-icon class="col-1 self-center" name="check" size="1.5em" />
           <div class="col-11">Pre requisito 1</div>
         </div>
         <div class="row no-wrap text-grey-7 q-mt-md">
           <q-icon class="col-1 self-center" name="check" size="1.5em" />
           <div class="col-11">Pre requisito 1</div>
         </div>
         <div class="row no-wrap text-grey-7 q-mt-md">
           <q-icon class="col-1 self-center" name="check" size="1.5em" />
           <div class="col-11">Pre requisito 1</div>
         </div>
       </div>
     </div>
    </div>
  </div>
</template>
<script>
import {ref} from 'vue'
export default {
  setup(){

    return {
      expand_description: ref(false)
    }
  }

};
</script>
<style scoped lang="scss">
.content-description{
  position: relative;
  &:before{
    content: "";
    display: block;
    width: 100%;
    height: 25px;
    background: #ffffffe3;
    position: absolute;
    bottom: 0;
  }
}
</style>