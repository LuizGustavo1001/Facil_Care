<template>
  <transition name="overlay-fade" mode="out-in">
    <!-- App Overlay -->
    <div
        v-if="isOverlayActive"
        class="overlay fixed"
    />
  </transition>
</template>

<style scoped>
  .overlay {
    background: var(--color-overlay);
    width: 100dvw;
    height: 100dvh;

    z-index: 9;
  }

  .overlay-fade-enter-active,
  .overlay-fade-leave-active {
    transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .overlay-fade-enter-from,
  .overlay-fade-leave-to {
    opacity: 0;
  }
</style>

<script setup lang="ts">
  import { computed } from "vue"
  import { useOverlay } from "../../composables/components/useOverlay"

  const overlay = useOverlay()
  const isOverlayActive = computed<boolean>(() => overlay.isActive.value)
</script>
