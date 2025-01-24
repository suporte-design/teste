<template>
    <div>
      <q-skeleton
        type="text"
        class="text-bold"
        width="200px"
        height="24px"
      />
      <template v-for="i in 2" :key="i">
        <!-- Título do grupo -->
        <div class="q-mt-sm">
          <q-skeleton
            type="text"
            class="text-bold text-pink-4"
            width="200px"
            height="24px"
          />
        </div>
        
        <!-- Simulação do q-option-group -->
        <div class="option-group q-mt-sm">
          <template v-for="j in 3" :key="j">
            <div class="q-mb-sm flex items-center">
              <q-skeleton
                type="checkbox"
                class="q-mr-sm"
                size="24px"
              />
              <q-skeleton
                type="text"
                width="250px"
                height="16px"
              />
            </div>
          </template>
        </div>
      </template>
    </div>
  </template>
  
  <script setup>
  // Não precisa de lógica, é apenas um skeleton
  </script>
  
  <style lang="scss" scoped>
  .option-group {
    font-size: 8pt !important;
    margin-top: -1px;
  }
  </style>