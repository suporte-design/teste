<template>
  <div class="row bg-grey-4">
    <div class="col-8 q-mr-auto q-ml-auto">
      <edit />
    </div>
  </div>
</template>

<script>
import edit from "./edit.vue";

export default {
  name: "EditPendingComponent",

  components: { edit },
};
</script>
