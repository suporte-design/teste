<template>
  <div class="quiz-play" v-if="questionnaire">
    <div class="content">
      <p class="title">{{questionnaire.title}}</p>
      <question-option v-for="question in questionnaire.questions"
                       :key="question.id" class="q-mb-lg"
                       :question="question"
      />
    </div>
  </div>
</template>
<script>
import QuestionOption from "@/modules/main/pages/course/components/questionOption";
import {createNamespacedHelpers} from "vuex-composition-helpers";
import {ref} from "vue";
const {useActions} = createNamespacedHelpers('course')
export default {
  components: {QuestionOption},
  props: {
    contentable: {
      type: Object,
      required: true
    }
  },
  setup(props){
    const questionnaire = ref(null)

    const {fetchQuestionnaireItems} = useActions(['fetchQuestionnaireItems'])

    fetchQuestionnaireItems({questionnaire_id: props.contentable.questionnaire_id })
        .then( (data) => questionnaire.value = data )

    return {
      questionnaire
    }

  }
}
</script>
<style lang="scss">
.quiz-play{
  width: 100%;
  margin: 0 10px;
  background: white;
  max-height: 76vh;
  overflow: auto;
  .content{
    .title{
      font-size: 1.5em;
      font-weight: bolder;
      color: #bababa;
    }
    margin: 10% 15%;
  }
}
</style>