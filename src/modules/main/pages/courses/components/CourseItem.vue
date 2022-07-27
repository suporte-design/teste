<template>
  <div class="course default-shadow default-card-border bg-white q-pa-lg default-rounded">
    <div class="title">Marketing Digital</div>
    <div class="win-points q-mb-sm">
      <q-icon size="1.5em" name="monetization_on" />
      <span>Ganhe <strong>75 de pontos</strong></span>
    </div>
    <div class="img-content">
      <span class="img" style=' background-image: url("https://h5p.org/sites/default/files/h5p/content/1209180/images/file-6113d5f8845dc.jpeg");'></span>
    </div>
    <div class="description">
      his article is about visual artifacts or reproductions. For other uses, see Image (disambiguation).
    </div>
    <div class="q-gutter-y-md column">
      <q-rating
          model-value="3"
          readonly
          size="1em"
          color="#edac2a"
          icon="star_border"
          icon-selected="star"
      />
    </div>
    <div class="code">
      COD: MKT54632358
    </div>
    <q-btn
        class="q-ma-sm default-rounded text-weight-regular full-width"
        unelevated
        color="dark"
        :to="{ name: 'my-points.how-get' }"
        :label="'Gratuito'"
    />
  </div>
</template>
<script>

export default {
  setup () {

  }
}
</script>
<style lang="scss">
.course{
  max-width: 250px;
  width: 100%;
  .q-rating__icon{
    text-shadow: none !important;
  }
  .title{
    text-align: center;
  }
  .win-points{
    color: #ff5768;
    text-align: center;
    i{
      margin-right: 10px;
    }
  }
  .img-content{
    width: 100%;
    overflow: hidden;
    .img{
      display: block;
      width: 100%;
      height: 10em;
      background-position: center;
      background-size: 100%;
    }
  }
  .description{
    margin-top: 10px;
    margin-bottom: 8px;
    font-size: 12px;
    font-weight: 400;
    text-align: justify;

  }
  .code{
    margin-top: 10px;
    font-size: 10px;
  }
}
</style>