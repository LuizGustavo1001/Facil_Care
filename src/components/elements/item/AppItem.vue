<template>
  <div
      :style="[utils.getBorderRadius(props.borderRadius)]"
      :class="[
        computedAlignCenter,
        computedFocusShadow
      ]"
      class="app-content-item"
  >
    <slot name="leftBox" />
    <slot name="middleBox"/>
    <slot name="rightBox"/>
  </div>
</template>

<script setup lang="ts">
  /**
   * @file AppItem.vue
   * @author FacilCare Development Team
   *
   * @slots
   * - **leftBox**
   *
   * - **middleBox**
   *
   * - **rightBox**
   *
   * @description
   * Base item card component, used to display content. Is **not** supose to be raw instantiated
   */

  import { computed } from "vue"
  import { useUtils } from "../../../composables/useUtils"
  import { BORDER_RADIUS } from "../../../constants/sysStylish"
  import type { AppContentItemProps } from "../../../interfaces/components/IContentItem"

  // COMPOSABLES
  const utils = useUtils()

  const props = withDefaults(defineProps<AppContentItemProps>(), {
    borderRadius: BORDER_RADIUS.FULL,

    alignCenter: false,
    shadowFocus: false
  })

  // COMPUTED PROPERTIES
  const computedAlignCenter = computed(() => {
    return props.alignCenter
        ? "align-center"
        : ""
  })

  const computedFocusShadow = computed(() => {
    return props.shadowFocus
        ? utils.getCssVar("--shadow-focus", document.body)
        : ""
  })
</script>

<style scoped></style>