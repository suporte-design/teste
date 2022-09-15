<template>
  <my-upload
    lang-type="pt-br"
    img-format="jpg, jpeg"
    :field="config.field"
    :width="300"
    :height="300"
    :max-size="1024"
    :params="params"
    :headers="config.headers"
    :url="config.url"
    v-model="dialog"
    :no-circle="true"
    :no-square="true"
    @crop-upload-success="cropUploadSuccess"
    @crop-upload-fail="cropUploadFail"
  />
  <span class="text-grey-6" style="font-size: 10px;">{{
    $t("account.pic_dimensions")
  }}</span>
  <span class="text-grey-6" style="font-size: 10px;">{{
    $t("account.pic_size")
  }}</span>
  <div class="q-pa-md">
    <q-item @click="showUploader()" clickable>
      <q-item-label>
        {{ $t("account.change_photo") }}
      </q-item-label>
    </q-item>
    <q-item
      :disable="inRequest || photo === null"
      clickable
      @click="deletePhotoClick"
    >
      <q-item-label class="text-red">
        {{ $t("account.delete_photo") }}
      </q-item-label>
    </q-item>
  </div>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { notifyError, notifyInfo } from "@/shared/helpers/notify";
import myUpload from "vue-image-crop-upload";
import { ref } from "vue";

const accountStore = createNamespacedHelpers("account");
const authStore = createNamespacedHelpers("auth");

export default {
  name: "UploadPhoto",

  components: { myUpload },
  
  setup() {
    const dialog = ref(false),
      { config } = accountStore.useGetters({
        config: "getImageUploadConf",
      }),
      { photo } = authStore.useGetters({ photo: "getPhoto" }),
      { setUserPartnerAction } = authStore.useActions(["setUserPartnerAction"]),
      { removeAccountPhoto } = accountStore.useActions(["removeAccountPhoto"]),
      inRequest = ref(false);

    const cropUploadSuccess = (partner) => {
        setUserPartnerAction(partner);
      },
      cropUploadFail = () => {};

    const deletePhotoClick = () => {
      inRequest.value = true;
      removeAccountPhoto()
        .then(() => {
          notifyInfo("notify.success");
        })
        .catch(() => {
          notifyError("notify.unprocessed_error_on_delete");
        })
        .finally(() => (inRequest.value = false));
    };

    const showUploader = () => {
        dialog.value = true;
      },
      srcFileSet = () => {
        // tamanho da imagem como 1mb
        if (photo && photo.length > 0) {
          return photo[0].url;
        }
      };

    return {
      dialog,
      config,
      photo,
      inRequest,
      srcFileSet,
      cropUploadSuccess,
      cropUploadFail,
      deletePhotoClick,
      showUploader,
    };
  },
};
</script>
