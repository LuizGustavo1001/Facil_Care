<template>
  <div class="view regular">
    <!-- FallBack View -->
    <div class="flex align-center justify-center flex-column gap-1" style="height: 100dvh">
      <p class="medium-weight">{{ getFallbackMessage() }}...</p>

      <action-button
          :tag="BUTTON_TAG.ROUTER"
          to="/"
          :title="getFallbackBtnMessage()"
          :padding="BUTTON_PADDING.MEDIUM"
      />
    </div>

    <AppFooter page="fallback" />
  </div>
</template>

<script setup lang="ts">
  import { useUtils } from "../composables/useUtils"
  import { BUTTON_TAG } from "../constants/components/tags"
  import { BUTTON_PADDING } from "../constants/components/buttons"

  import ActionButton from "../components/buttons/ActionButton.vue"
  import AppFooter from "../components/layout/AppFooter.vue"

  // COMPOSABLES
  const utils = useUtils()

  // FUNCTIONS
  const getFallbackMessage = (): string => {
    const key = `utils.pageFallback.title`
    return utils.getTranslate(key)
  }

  const getFallbackBtnMessage = (): string => {
    const key = `utils.pageFallback.button`
    return utils.getTranslate(key)
  }
</script>