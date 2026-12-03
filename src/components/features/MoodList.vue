<template>
  <div class="mood-list flex gap-1">
    <slot />
  </div>
</template>

<style scoped>
  @media (max-width: 768px) {
   .mood-list {
     justify-content: center;
   }
  }
</style>

<script setup lang="ts"></script>