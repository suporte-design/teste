<template>
  <div class="row justify-center">
    <div class="q-mt-lg card-carrousel-content">
      <div v-if="in_request === false && closeBoxes === false"
           class="row q-col-gutter-xs justify-center" >
        <div
            class="col-4 card-carrousel-width"
            v-for="index in max_upload"
            :key="`image-upload-${index-1}`">
          <image-up-loader
              :image="photos[index-1] || {}"
              :config="config"
              @image-uploaded="onUploadedImage"
              @image-deleted="onDeleteImage"
          />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import ImageUpLoader from "@/modules/main/pages/me-store/components/imageUpLoader";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import {ref, nextTick} from "vue";
import {notifyInfo} from "@/shared/helpers/notify";
const { useGetters, useActions } = createNamespacedHelpers("me_store");
export default {
  components: { ImageUpLoader },
  setup() {
    const { photos, in_request, max_upload, config } = useGetters({
      max_upload: "getPhotoMaxUpload",
      photos: "getPhotos",
      config: "getImageUploadConf",
      in_request: "isInRequest"
    }), closeBoxes = ref(false);

    const { pushNewImage, deleteEcommPhoto } = useActions(['pushNewImage', 'deleteEcommPhoto'])

    function onUploadedImage( photo ){
      pushNewImage(photo)
      nextTick( () => closeBoxes.value = false )
    }

    function onDeleteImage( id ) {
      deleteEcommPhoto({ id: id })
          .catch( () => notifyInfo('notify.unprocessed_error_on_delete') )
          .finally( () => {
            closeBoxes.value = true
            nextTick( () => closeBoxes.value = false )
          })
    }

    return {
      max_upload,
      closeBoxes,
      config,
      in_request,
      photos,
      onDeleteImage,
      onUploadedImage
    };
  }
};
</script>
<style lang="scss" scoped>

.card-carrousel-width{
  width: 200px;
  height: 300px;
}

.desktop{
  .card-carrousel-width{
    margin: 10px 15px;
  }
}

.mobile{
  .card-carrousel-width{
    width: calc(200px/2);
    height: calc(300px/2);
  }
}
</style>