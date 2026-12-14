<template>
  <nav class="main-navigation-bar flex gap-05 align-center justify-center">
    <nav-bar-button
        v-for="item in mainNavigationBar"
        :key="item.id"

        :to="item.href"
        :isActive="isItemActive(item.id)"
        :icon-line="item.iconLine"
        :icon-fill="item.iconFill"
        :label="getItemTitle(item.id)"
    />
  </nav>
</template>

<script setup lang="ts">
  import { computed } from "vue"
  import { mainNavigationBar } from "../../locales/projectConfig"
  import { useUtils } from "../../composables/useUtils"

  import NavBarButton from "../buttons/NavBarButton.vue"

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

<style scoped>
.main-navigation-wrapper {
  position: fixed;
  bottom: calc(1rem + env(safe-area-inset-bottom, 0px));
  inset-inline: 0;
  margin-inline: auto;

  width: fit-content;
  max-width: calc(100dvw - 2rem);

  z-index: 4;
}

.main-navigation-bar {
  position: fixed;
  bottom: calc(1rem + env(safe-area-inset-bottom, 0px));
  inset-inline: 0;
  margin-inline: auto;

  width: fit-content;
  max-width: calc(100dvw - 2rem);

  z-index: 4;

  padding: var(--spacing-2xs);
  border-radius: var(--radius-full);
  box-shadow: var(--shadow-elevation-sm);

  border: 1px solid var(--color-border-default-subtle);
  background: var(--color-bg-primary-alpha-90);
}
</style>
