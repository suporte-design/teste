<template>
<div class="column c-question">
  <div v-html="question.question" />
  <q-option-group
      :options="options"
      :type="question_type"
      v-model="group"
  />
</div>
</template>
<script>
import {ref} from "vue";
import {orderBy, pickBy, map} from "lodash";

export default {
  props:{
    question: {
      type: Object,
      required: true
    }
  },
  setup (props) {
    
    const question_type = 'radio';

    function builtOptions() {
      let items = orderBy(pickBy(
              props.question.answer_options, (s) => s.active === 1 ),
          'sequence'
      )

      return map(items, (item) =>
          ({ label: item.answer, value: item.id, color: 'black' }))
    }


    return {
      group: ref(null),
      options: builtOptions(),
      question_type
    }
  }
}
</script>
<style lang="scss">
.reading-play{

}
</style>