<template>
  <app-button
    v-bind="baseProps"
    class="nav-bar-button flex flex-column align-center gap-03 tap-highlight animated active-border overflow-hidden medium-weight"
    :data-active="props.isActive"
  >
  <template #middleBox>
    <app-icon
        :icon="computedIcon"
        size="23px"
    />

    <p
        v-if="props.label"
        class="label"
    >
      {{ props.label }}
    </p>
  </template>
  </app-button>
</template>

<script setup lang="ts">
  /**
   * @file NavBarButton.vue
   * @author FacilCare Development Team
   *
   * @description
   * A reusable navigation bar component. Is supose to be used
   * just within `AppNavBar` or other navigation bar component.
   *
   * @example
   * <nav-bar-button
   *    v-for="item in mainNavigationBar"
   *    :key="item.id"
   *
   *    :to="item.href"
   *    :isActive="isItemActive(item.id)"
   *    :icon-line="item.iconLine"
   *    :icon-fill="item.iconFill"
   *    :label="getItemTitle(item.id)"
   *  />
   */

  import { computed } from "vue"

  import { icons } from "../../assets/icons/icons"

  import type { AppButtonProps, NavBarButtonProps } from "../../interfaces/components/IButton"

  import AppButton from "./AppButton.vue"
  import AppIcon from "../icons/AppIcon.vue"

  // PROPS WITH DEFAULTS
  const props = withDefaults(defineProps<NavBarButtonProps>(), {
    label: "",
    iconLine: icons["logo-line"],
    iconFill: icons["logo-fill"],
    isActive: false
  })

  // BASE COMPONENT PROPS
  const baseProps = computed<AppButtonProps>(() => ({
    tag: "router",

    to: props.to,
    target: props.target,

    borderRadius: "full",

    alignCenter: true,
    shadowFocus: false
  }))

  // COMPUTED
  const computedIcon = computed(() => {
    return props.isActive
        ? props.iconFill
        : props.iconLine
  })
</script>

<style scoped>
  .nav-bar-button {
    isolation: isolate;

    padding: var(--spacing-xs) var(--spacing-xl);
    border-radius: var(--radius-full);

    font-size: var(--font-caption);
    color: var(--color-text-primary-muted);

    white-space: nowrap;

    transition: all 0.2s ease
  }
  .nav-bar-button[data-active="true"] {
    background: var(--color-bg-primary);
    color: var(--color-text-brand);
  }
  .nav-bar-button:hover {
    background: var(--color-bg-hover);
  }
  .nav-bar-button:focus-visible {
    outline: 2px solid var(--color-text-brand);
    outline-offset: 2px;
  }

  /* HIGH CONTRAST */
  [data-theme="highContrast"] .nav-bar-button[data-active="true"] {
    color: var(--color-text-brand);
  }
  [data-theme="highContrast"] .nav-bar-button:focus-visible {
    outline-color: var(--color-text-brand);
  }
</style>
