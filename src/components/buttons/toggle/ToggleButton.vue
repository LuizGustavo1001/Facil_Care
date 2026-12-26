<template>
  <app-button
    v-bind="baseProps"
    class="toggle-button flex-shrink"
    :aria-pressed="props.isSelected"
    @click="$emit('click')"
  >
    <template #middleBox>
      <span class="text truncate-single">
        {{ props.text }}
      </span>
    </template>
  </app-button>
</template>

<script setup lang="ts">
  import { computed } from "vue"

  import type { AppButtonProps, ToggleButtonProps } from "../../../interfaces/components/IButton"

  import { BORDER_RADIUS, PADDING_SIZE } from "../../../constants/sysStylish"
  import { BUTTON_TAG } from "../../../constants/components/tags"

  import AppButton from "../AppButton.vue"

  // BASE COMPONENT PROPS
  const baseProps = computed<AppButtonProps>(() => ({
    tag: BUTTON_TAG.BUTTON,

    padding: PADDING_SIZE.NONE,
    borderRadius: BORDER_RADIUS.FULL,

    alignCenter: true,
    shadowFocus: false
  }))

  const props = withDefaults(defineProps<ToggleButtonProps>(), {
    text: "",
    isSelected: false
  })

</script>

<style scoped>
  .toggle-button {
    min-width: 0;
    max-width: 100%;

    padding: var(--spacing-sm) var(--spacing-xl);

    font-weight: var(--semi-bold-weight);
    color: inherit;
  }

  .toggle-button[aria-pressed="true"] {
    color: var(--color-text-btn-brand);
  }

  @media (hover: hover) {
    .toggle-button[aria-pressed="false"]:hover {
      background-color: var(--color-bg-hover);
    }
  }
</style>