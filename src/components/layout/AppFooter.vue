<template>
  <footer class="footer flex flex-column gap-05 fixed width-full">
    <!-- App Footer -->
    <div v-if="currentPage">
      <action-button
          v-for="btn in currentPage.buttons"
          :key="btn.id"

          tag="router"
          :to="btn.link"

          :leftIcon="btn.leftIcon"
          :rightIcon="btn?.rightIcon || icons['chevron-right']"

          :padding="BUTTON_PADDING.MEDIUM"
          :borderRadius="BORDER_RADIUS.FULL"

          :title="utils.getTranslate(`footer.${props.page}.buttons.${btn.id}.title`)"
      />
    </div>

    <p class="brand text-muted text-center">2026 - Facil Care</p>
  </footer>
</template>

<script setup lang="ts">
  import { computed } from "vue"
  import { icons } from "../../assets/icons/icons"
  import { footers } from "../../locales/projectConfig"

  import { BORDER_RADIUS } from "../../constants/sysStylish"
  import { BUTTON_PADDING } from "../../constants/components/buttons"

  import type { FooterPage } from "../../interfaces/components/ILayout"

  import { useUtils } from "../../composables/useUtils"

  import ActionButton from "../buttons/ActionButton.vue"

  // TYPES & INTERFACES
  interface AppFooterProps {
    page?: string
  }

  // PROPS DEFAULT VALUES
  const props = withDefaults(defineProps<AppFooterProps>(), {
    page: ""
  })

  // COMPOSABLES
  const utils = useUtils()

  // COMPUTED PROPERTIES
  const currentPage = computed<FooterPage | null>(() => {
    const foundPage = (footers as FooterPage[]).find(footer => footer.id === props.page)

    return foundPage || null
  })
</script>

<style scoped>
  .footer {
    bottom: 0;

    padding: var(--spacing-sm);
    background: var(--color-bg-primary);
    box-shadow: var(--shadow-up);

    border-radius: var(--radius-2xl) var(--radius-2xl) 0 0;
  }
  .footer .brand {
    font-size: var(--font-caption);
    font-weight: var(--bold-weight);
  }
</style>
