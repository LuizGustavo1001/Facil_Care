<template>
  <transition name="snackbar-transition" mode="out-in">
    <!-- AppSnackbar -->
    <div
        v-if="props.isActive"
        class="snackbar flex gap-1 align-center justify-between cursor-pointer fixed tap-highlight"

        :data-variant="props.type"
    >
    <span class="flex gap-05 align-center flex-grow-1">
      <app-icon
          :icon="iconFill['warning-circle']"
          size="25px"
      />

      <span class="snackbar-text flex-grow-1">
        {{ props.message }}
      </span>
    </span>

      <app-icon
          :icon="icons.close"
          class="right-icon"
          style="align-self: flex-start;"
      />
    </div>
  </transition>
</template>

<script setup lang="ts">
  /**
   * @file AppSnackbar.vue
   * @author FacilCare Development Team
   *
   * @description
   * A component represents a warning message at the
   * bottom of the screen. Got some color variants
   * and is supose to be an **Singleton** component.
   */

  import { icons } from "../../assets/icons/icons"
  import { iconFill } from "../../assets/icons/iconFill"

  import { SNACKBAR_TYPE } from "../../constants/components/layouts"
  import type { SnackbarType } from "../../types/components/layout"

  import AppIcon from "../icons/AppIcon.vue"

  // TYPES & INTERFACES
  interface AppSnackbarProps {
    message?: string
    type?: SnackbarType
    isActive: boolean
  }

  // PROPS DEFAULT VALUES
  const props = withDefaults(defineProps<AppSnackbarProps>(), {
    message: "",
    type: SNACKBAR_TYPE.SUCCESS
  })
</script>

<style scoped>
  .snackbar {
    padding: var(--spacing-md);

    bottom: 2em;
    left: 50%;
    transform: translateX(-50%);

    width: 90dvw;
    max-width: 450px;

    border-radius: var(--radius-md);
    font-size: var(--font-error);

    box-shadow: var(--shadow-elevation-sm);

    z-index: 12;
  }

  .snackbar-transition-enter-active,
  .snackbar-transition-leave-active {
    transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .snackbar-transition-enter-from,
  .snackbar-transition-leave-to {
    opacity: 0;
    transform: translate(-50%, -50%) scale(80%);
  }

  /* VARIANTS */
  /* 1. Success */
  .snackbar[data-variant="success"] {
    background: var(--color-bg-green);
    color: var(--color-text-green);
  }

  /* 2. Error */
  .snackbar[data-variant="error"] {
    background: var(--color-bg-red);
    color: var(--color-text-red);
  }

  /* 3. Warning */
  .snackbar[data-variant="warning"] {
    background: var(--color-bg-orange);
    color: var(--color-text-orange);
  }

  /* 4. Info */
  .snackbar[data-variant="info"] {
    background: var(--color-bg-blue);
    color: var(--color-text-blue);
  }
</style>