<template>
  <app-button
      v-bind="baseProps"
      class="quick-access-button"
  >
    <template #middleBox>
      <div
          class="hero flex flex-column align-center gap-05"
          @click="$emit('toggleItem', $event)"
      >
        <icon-with-background
            :icon="props.icon"
            size="17px"
            :color="props.colorTheme"
        />

        <h3
            v-if="props.title"
            class="item-text-title truncate-single"
            :style="props.titleFontSize"
        >
          {{ props.title }}
        </h3>
      </div>
    </template>
  </app-button>
</template>

<script setup lang="ts">
  import { computed } from "vue"

  import type { AppButtonProps, QuickAccessButtonProps } from "../../../interfaces/components/IButton"

  import { BUTTON_FONT_SIZE } from "../../../constants/components/buttons"
  import { BORDER_RADIUS } from "../../../constants/sysStylish"
  import { BUTTON_TAG } from "../../../constants/components/tags"
  import { ICON_WITH_BG_VARIANT } from "../../../constants/components/icons"

  import { iconLine } from "../../../assets/icons/iconLine"

  import IconWithBackground from "../../icons/IconWithBackground.vue"
  import AppButton from "../AppButton.vue"

  // PROPS DEFAULT VALUES
  const props = withDefaults(defineProps<QuickAccessButtonProps>(), {
    title: "",

    titleFontSize: () => BUTTON_FONT_SIZE.MEDIUM,
    borderRadius: BORDER_RADIUS.NONE,

    icon: iconLine["pencil"],
    colorTheme: ICON_WITH_BG_VARIANT.BLUE
  })

  // BASE COMPONENT PROPS
  const baseProps = computed<AppButtonProps>(() => ({
    tag: BUTTON_TAG.BUTTON,
    borderRadius: props.borderRadius,

    alignCenter: props.alignCenter,
    shadowFocus: props.shadowFocus
  }))

  // COMPUTED
  const computedBackgroundColor = computed(() => {
    return `color-mix(in srgb, var(--color-bg-${props.colorTheme}) 30%, transparent)`
  })
</script>

<style scoped>
  .quick-access-button {
    background: v-bind(computedBackgroundColor);

    padding: var(--spacing-sm);
    border-radius: var(--radius-sm);

    color: inherit;
  }
</style>