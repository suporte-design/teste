<template>
<div class="row full-width" style="flex: 1">
  <iframe
      width="100%"
      height="100%"
      frameborder="0"
      :src="contentable.url"
      allow="autoplay; encrypted-media"
      allowfullscreen="">
  </iframe>
  <finish-button />
</div>
</template>
<script>
import FinishButton from "@/modules/main/pages/course/components/finishButton";
export default {
  components: {FinishButton},
  props: {
    contentable: {
      type: Object,
      required: true
    }
  }
}
</script>
<style lang="scss">

</style>