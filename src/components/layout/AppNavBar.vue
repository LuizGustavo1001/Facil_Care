<template>
  <nav class="main-navigation-bar fixed width-fit flex gap-03 align-center justify-center">
    <!-- Main Navigation Bar -->
    <RouterLink
        v-for="item in mainNavigationBar"
        :key="item.id"
        :to="item.href"
        :class="[{ active: isItemActive(item.id) }]"
        class="nav-item relative flex flex-column gap-03 align-center active-border tap-highlight animated overflow-hidden medium-weight"
    >
      <div class="wrapper flex align-center justify-center">
        <Icon
          :icon="
            isItemActive(item.id)
                ? item.iconFill
                : item.iconLine
          "
          size="23px"
        />
      </div>

      <p
          v-if="getItemTitle(item.id)"
          class="label"
      >
        {{ getItemTitle(item.id) }}
      </p>
    </RouterLink>
  </nav>
</template>

<style scoped>
  .main-navigation-bar {
    bottom: calc(1rem + env(safe-area-inset-bottom));
    left: 50%;

    transform: translateX(-50%);

    max-width: calc(100dvw - 2rem);

    padding: var(--spacing-2xs);
    border-radius: var(--radius-full);
    box-shadow: var(--shadow-elevation-sm);

    border: 1px solid var(--color-border-default-subtle);
    background: var(--color-bg-primary-alpha-90);

    z-index: 4;
  }

  .nav-item {
    isolation: isolate;

    padding: var(--spacing-xs) var(--spacing-xl);
    border-radius: var(--radius-full);

    font-size: var(--font-caption);
    color: var(--color-text-primary-muted);

    white-space: nowrap;

    transition: all 0.2s ease
  }
  .nav-item.active {
    background: var(--color-bg-primary);
    color: var(--color-text-blue);
  }
  .nav-item:hover {
    background: var(--color-bg-hover);
  }
  .nav-item:focus-visible {
    outline: 2px solid var(--color-text-blue);
    outline-offset: 2px;
  }

  /* HIGH CONTRAST */
  .highContrast .nav-item.active {
    color: var(--color-text-brand);
  }
  .highContrast .nav-item:focus-visible {
    outline-color: var(--color-text-brand);
  }

</style>

<script setup lang="ts">
  import { computed } from "vue"
  import { mainNavigationBar } from "../../locales/projectConfig"
  import { useUtils } from "../../composables/useUtils"

  import Icon from "../icons/Icon.vue"

  // TYPES & INTERFACES
  interface Props {
    activeItem?: string | null | undefined
  }

  // PROPS DEFAULT VALUES
  const props = withDefaults(defineProps<Props>(), { activeItem: null })

  // COMPOSABLES
  const utils = useUtils()

  // COMPUTED PROPERTIES
  const computedActiveItem = computed<string | null>(() => {
    return props.activeItem
        ?? mainNavigationBar[0].id
        ?? null
  })

  // FUNCTIONS
  const getItemTitle = (itemId: string): string => {
    const key = `mainNavigationBar.${itemId}.title`
    return utils.getTranslate(key)
  }

  const isItemActive = (itemId: string): boolean => {
    return itemId === computedActiveItem.value
  }
</script>