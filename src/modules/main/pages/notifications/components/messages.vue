<template>
  <message-item-empty v-if="messages.length === 0 && !showSkeleton" />
  <message-item-skeleton
      v-else-if="showSkeleton"
      v-for=" key in 3 " :key="`skeleton-${key}`"
      :show-icon="showIcon"/>
  <message-item v-else v-for="msg in messages"
                :key="msg.id"
                :item-class="itemClass"
                :show-icon="showIcon"
                :message="msg"
                :expand-message="msg.id === labelExpanded"
                @click="itemClicked(msg.id)" />
</template>
<script>
import {ref} from "vue";
import MessageItem from "@/modules/main/pages/notifications/components/messageItem";
import MessageItemEmpty from "@/modules/main/pages/notifications/components/messageItemEmpty";
import MessageItemSkeleton from "@/modules/main/pages/notifications/components/messageItemSkeleton";
export default {
  components: {MessageItemSkeleton, MessageItemEmpty, MessageItem},
  props: {
    showSkeleton: {
      type: Boolean,
      default: false,
    },
    showIcon: {
      type: Boolean,
      default: true,
    },
    itemClass: {
      type: String,
    },
    messages: {
      type: Array,
      required: true
    }
  },
  setup(){

    const labelExpanded = ref( null )

    function itemClicked(keyId){
      if(labelExpanded.value === keyId){
        labelExpanded.value = null
      } else{
        labelExpanded.value = keyId
      }
    }

    return {
      itemClicked,
      labelExpanded,
    }
  }
}
</script>
