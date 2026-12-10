<template>
  <div class="card-btn-list flex gap-1">
    <slot />
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
  .card-btn-list {
    flex-wrap: wrap;
  }
</style>