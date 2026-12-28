<template>
  <transition name="popup-fade" mode="out-in">
    <!-- App Popup Template -->
    <div
        v-if="props.isOpen"
        :ref="setPopupRef"
        class="popup fixed flex flex-column gap-1 overflow-auto"
    >
      <!-- Header -->
      <header
        v-if="$slots.header"
        class="popup-header"
      >
        <slot name="header" />
      </header>

      <!-- Main -->
      <div
          v-if="$slots.main"
          class="popup-main flex flex-column gap-1" >
        <slot name="main" />
      </div>

      <!-- Footer -->
      <template v-if="$slots.footer">
        <slot name="footer" />
      </template>
    </div>
  </transition>
</template>

<script setup lang="ts">
  import type { ComponentPublicInstance } from "vue"
  import type { PopupRefHolder } from "../../../interfaces/components/IPopup"

  interface Props {
    isOpen: boolean
    popupRef: PopupRefHolder
  }

  const props = defineProps<Props>()

  const setPopupRef = (el: Element | ComponentPublicInstance | null): void => {
    props.popupRef.ref.value = el instanceof HTMLElement ? el : null
  }
</script>

<style scoped>
  .popup {
    z-index: 10;

    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);

    width: 400px;
    max-width: 90dvw;
    max-height: 90dvh;

    padding: var(--spacing-md);
    border-radius: var(--radius-md);
    background: var(--color-bg-primary);

    box-shadow: var(--shadow-focus);
  }

  .popup-fade-enter-active,
  .popup-fade-leave-active {
    transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .popup-fade-enter-from,
  .popup-fade-leave-to {
    opacity: 0;
    transform: translate(-50%, -50%) scale(80%);
  }
</style>
