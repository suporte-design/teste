<template>
    <div class="custom-details">
      <button class="custom-details-summary" @click="toggleOpen">
        {{ summary }}
      </button>
      <div class="custom-details-content">
        {{ details }}
      </div>
    </div>
  </template>
  
  <script setup>

    import {} from 'vue'

  </script>
  
  <style scoped>
    .custom-details button {
        width: 100%;
        outline: none;
        text-align: left;
        padding-left: 30px;
        border: none;
        border-radius: 2.5rem;
        font-weight: normal;
        height: 70px;
        font-size: max(16px, min(2vw, 19px));
    }

    .custom-details button.details-active {
        background-color: var(--flip-color-primary);
        color: #fff;
    }
  </style>