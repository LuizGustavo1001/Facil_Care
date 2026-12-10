<template>
  <div class="fallback-card flex flex-column align-center justify-center gap-1">
    <app-icon
        :icon="currentIcon"
        :size="props.size"
    />

    <h3 class="text-center medium-weight">{{ currentText }}</h3>
  </div>
</template>

<script setup lang="ts">
  /**
   * @file AppInfoCard.vue
   * @author FacilCare Development Team
   *
   * @description
   * A reusable card to display a fallback at
   * the center of a container with a big icon to
   * represent the fallback information.
   *
   * @example
   *  <fallback-card
   *    v-else
   *    key="no-medicines"
   *    :type="FALLBACK_CARD_TYPE.MEDICINE"
   *    :size="FALLBACK_CARD_ICON_SIZE.MEDIUM"
   *  />
   */

  import { computed } from "vue"
  import { useUtils } from "../../composables/useUtils"

  import { FALLBACK_CARD_ICON_SIZE, FALLBACK_CARD_ICON, FALLBACK_CARD_TYPE } from "../../constants/components/cards"
  import type { FallbackCardIcon, FallbackCardSize, FallbackCardType } from "../../types/components/cards"

  import AppIcon from "../icons/AppIcon.vue"

  // INTERFACES
  interface Props {
    type?: FallbackCardType
    size?: FallbackCardSize
  }

  // COMPOSABLES
  const utils = useUtils()

  // PROPS
  const props = withDefaults(defineProps<Props>(), {
    type: FALLBACK_CARD_TYPE.ITEM,
    size: FALLBACK_CARD_ICON_SIZE.LARGE
  })

  // COMPUTED PROPERTIES
  const currentIcon = computed<FallbackCardIcon>(() => FALLBACK_CARD_ICON[props.type])

  const currentText = computed<string>(() => {
    const key = `utils.notFoundCard.${props.type}`
    return utils.getTranslate(key)
  })
</script>

<style scoped></style>