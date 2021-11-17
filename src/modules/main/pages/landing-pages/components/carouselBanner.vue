<template>
  <div v-if="banners.length > 1">
    <q-carousel
        animated
        navigation
        infinite
        arrows
        swipeable
        height='350px'
        control-type='flat'
        transition-prev='slide-right'
        transition-next='slide-left'
        :autoplay='autoplay'
        v-model='slide'
        @mouseenter='autoplay = false'
        @mouseleave='autoplay = true'   
    >
      <q-carousel-slide
          v-for="(banner, key) in (banners && banners.length ? banners : defaultCarousel)"
          :key="`carousel-banner-${banner.id}`" :name="key"
          :img-src="$q.platform.is.mobile ? banner.path_mobile:banner.path_desktop"
      />
    </q-carousel>
  </div>
  <div v-else>
    <q-carousel
        animated
        infinite
        swipeable
        height='350px'
        control-type='flat'
        :autoplay='autoplay'
        v-model='slide'
        @mouseenter='autoplay = false'
        @mouseleave='autoplay = true'   
    >
      <q-carousel-slide
          v-for="(banner, key) in (banners && banners.length ? banners : defaultCarousel)"
          :key="`carousel-banner-${banner.id}`" :name="key"
          :img-src="$q.platform.is.mobile ? banner.path_mobile:banner.path_desktop"
      />
    </q-carousel>
  </div>

 
    
</template>
<script>
import {ref, reactive} from "vue";
import {createNamespacedHelpers} from "vuex-composition-helpers";

const UseAssents = createNamespacedHelpers('assents')

export default {
  props: {
    banners: {
      type: Array,
      required: true
    },
    isArrows: false
  },
  setup(){

    const { bannerLpDefault } = UseAssents.useGetters([
      'bannerLpDefault'
    ])

    const defaultCarousel = reactive([{
      id: '-999-df',
      path_desktop: bannerLpDefault,
      path_mobile: bannerLpDefault
    }])

    const slide = ref(0),
        autoplay = ref(true)

    return {
      slide,
      defaultCarousel,
      autoplay
    }
  }
}
</script>
<style lang="scss" scoped>  

</style>