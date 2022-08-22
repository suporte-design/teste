<template>
  <div class="column c-question">
    <div class="c-question-t row no-wrap">
      <span class="q-mr-sm text-weight-bold row no-wrap">
        <span>{{question.sequence}}.</span>
        <q-icon v-if="isCorrect !== null"
                :name=" isCorrect ? 'check_circle': 'rule'"
                :color=" isCorrect ? 'positive': 'negative'"
                size="xs"
                class="q-ml-sm"
        ></q-icon>
      </span>
      <div v-html="question.question" />
    </div>
    <q-option-group v-if="options.length"
                    :options="options"
                    :type="question_type"
                    v-model="group"
                    @update:model-value="unificationOptionSelected"
    >
      <template v-slot:label="opt">
        <div class="row items-center no-wrap">
          <span>{{ opt.label }}</span>
          <q-icon v-if="getAnswerIcon(opt) !== null"
                  :name="getAnswerIcon(opt).name"
                  :color="getAnswerIcon(opt).color"
                  size="xs"
                  class="q-ml-sm"
          ></q-icon>
        </div>
      </template>
    </q-option-group>
    <p v-else class="text-negative default-card-border q-mt-lg">Sem respostas cadastradas para a pergunta</p>
  </div>
</template>
<script>
import {nextTick, ref, watch} from "vue";
import {orderBy, pickBy, map, find} from "lodash";

export default {
  emits: ['updatedQuestion'],
  props:{
    question: {
      type: Object,
      required: true
    },
    answer:{
      type: Object,
    }
  },
  setup (props, root) {

    const question_type = 'checkbox',
        group = ref([]),
        options = builtOptions(),
        isCorrect = ref(null)

    watch(() => props.answer, () => nextTick(() => checkAnswer()))

    function builtOptions() {
      let items = orderBy(pickBy(
              props.question.answer_options, (s) => s.active === 1 ),
          'sequence'
      )

      return map(items, (item) =>
          ({ label: item.answer, value: item.id, color: 'black', iconName: 'rule' }))
    }

    function checkAnswer(){
      if(props.answer){
        if(props.answer.status.toLowerCase() === 'correct'){
          isCorrect.value = true
        } else {
          isCorrect.value = false
        }
      }
    }

    function getAnswerIcon({value}){
      if(props.answer){
        if(find(props.answer.correct_answer_id, (v) => v==value)){
          return {
            name: 'done',
            color: 'positive'
          }
        } else {
          return {
            name: 'dangerous',
            color: 'negative'
          }
        }
      }
      return null
    }

    function unificationOptionSelected(){
      nextTick(() => {
        // if(group.value.length > 1){
        //   group.value = [
        //     group.value[group.value.length-1]
        //   ]
        // }
        root.emit('updatedQuestion', {
          question_id: props.question.id,
          answer_id: group.value || null
        })
      })
    }



    return {
      getAnswerIcon,
      unificationOptionSelected,
      options,
      group,
      isCorrect,
      question_type
    }
  }
}
</script>
<style lang="scss">
.c-question{
  &.positive{
    .c-question-t{
      color: var(--q-positive);
      font-weight: 500;
      opacity: .7;
    }
  }
  &.negative{
    .c-question-t{
      color: var(--q-negative);
      font-weight: 500;
      opacity: .7;
    }
  }
}
</style>