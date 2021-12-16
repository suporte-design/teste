<template>
  <div class="width-fit-content-flex default-rounded bg-white">
    <div class="q-ma-md lists">
      <checklist v-for="key in 8" :key="key" />
    </div>
  </div>
</template>
<script>
import Checklist from "./checklist";
export default {
  components: {Checklist},
  setup(){
    return {
    }
  }
}
</script>

<style scoped lang="scss">
.lists{
  >div{
    max-width: 500px;
    margin: 0 auto;
  }
  max-height: 200px;
  overflow-y: auto;
}
</style>