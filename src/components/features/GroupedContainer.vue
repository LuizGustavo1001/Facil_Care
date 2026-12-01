<template>
  <div class="grouped-container">
    <slot />
  </div>
</template>

<style scoped>
  .grouped-container {
    display: flex;
    flex-direction: column;
    gap: 0.3em;

    border-radius: var(--radius-xl);
  }
  .grouped-container > * {
    border-radius: var(--radius-2xs);
  }
  .grouped-container > *:first-child {
    border-top-left-radius: var(--radius-xl);
    border-top-right-radius: var(--radius-xl);
  }
  .grouped-container > *:last-child {
    border-bottom-left-radius: var(--radius-xl);
    border-bottom-right-radius: var(--radius-xl);
  }
</style>

<script setup lang="ts"></script>
