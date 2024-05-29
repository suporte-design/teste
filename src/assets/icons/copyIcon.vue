<template>
    <svg xmlns="http://www.w3.org/2000/svg" :fill="fill" height="20px" width="20px" viewBox="0 0 24 24"><path d="M14 8H4c-1.103 0-2 .897-2 2v10c0 1.103.897 2 2 2h10c1.103 0 2-.897 2-2V10c0-1.103-.897-2-2-2z"></path><path d="M20 2H10a2 2 0 0 0-2 2v2h8a2 2 0 0 1 2 2v8h2a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z"></path></svg>
</template>
<script setup>
import { defineProps } from 'vue'

defineProps({
  fill: {
    type: String,
    default: 'currentColor'
  }
})
</script>