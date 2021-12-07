<template>
  <category v-for="key in 5" :key="key" />
</template>
<script>
import Category from "./category";
export default {
  components: {Category}
}
</script>