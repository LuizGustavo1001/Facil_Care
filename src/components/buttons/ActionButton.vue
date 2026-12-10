<template>
  <app-button
      v-bind="baseProps"
      :data-variant="buttonServices.getVariantClass(props.variant)"
      class="action-btn align-center flex gap-03"
      :style="[props.padding]"
  >
    <!-- Left Icon -->
    <template v-if="props.leftIcon" #leftBox>
      <app-icon
          :icon="props.leftIcon"
          :size="props.leftIconSize"
          class="left-icon"
      />
    </template>

    <!-- Text -->
    <template #middleBox>
      <div class="btn-text flex flex-column gap-03 flex-grow-1">
        <p
            v-if="props.title"
            class="btn-text-title truncate-single medium-weight"
            :style="[props.titleFontSize]"
        >
          {{ props.title }}
        </p>

        <p
            v-if="props.description"
            class="btn-text-description truncate-multi"
            :style="[props.descriptionFontSize]"
        >
          {{ props.description }}
        </p>
      </div>
    </template>

    <!-- Right Icon -->
    <template v-if="props.rightIcon" #rightBox>
      <app-icon
          :icon="props.rightIcon"
          :size="props.rightIconSize"
          class="right-icon"
      />
    </template>
  </app-button>
</template>

<script setup lang="ts">
  /**
   * @file ActionButton.vue
   * @author FacilCare Development Team
   *
   * @description
   * A reusable and customizable regular action button component.
   *
   * @example
   * <action-button
   *   tag="button"
   *   variant="brand"
   *   :left-icon="icons.logo"
   *   :right-icon="icons['chevron-right']"
   *   title="Button title here"
   *   description="Button description here"
   * />
   */

  import { computed } from "vue"
  import { BUTTON_FONT_SIZE, BUTTON_PADDING } from "../../constants/components/buttons"

  import type { AppButtonProps, ActionButtonProps } from "../../interfaces/components/IButton"

  import { useButton } from "../../composables/components/useButton"

  import AppIcon from "../icons/AppIcon.vue"
  import AppButton from "./AppButton.vue"

  // COMPOSABLES
  const buttonServices = useButton()

  // BASE COMPONENT PROPS
  const baseProps = computed<AppButtonProps>(() => ({
    tag: props.tag,

    to: props.to,
    target: props.target,

    padding: props.padding,
    borderRadius: props.borderRadius,

    alignCenter: props.alignCenter,
    shadowFocus: props.shadowFocus
  }))

  // PROPS DEFAULT VALUES
  const props = withDefaults(defineProps<ActionButtonProps>(), {
    variant: "brand",
    leftIcon: "",
    rightIcon: "",

    leftIconSize: '25px',
    rightIconSize: '25px',

    padding: () => BUTTON_PADDING.MEDIUM,

    titleFontSize: () => BUTTON_FONT_SIZE.MEDIUM,
    descriptionFontSize: () => BUTTON_FONT_SIZE.SMALL,

    title: "",
    description: ""
  })
</script>

<style scoped>
  /* VARIANTS */

  /* 1. Transparent */
  .action-btn[data-variant="transparent"] {
    background: transparent;
    color: var(--color-text-btn-primary);
  }
  .action-btn[data-variant="transparent"]:hover {
    background: var(--color-bg-hover);
  }

  .action-btn[data-variant="transparent"] .left-icon {
    color: var(--color-text-btn-primary-subtle);
  }

  /* 2. Subtle */
  .action-btn[data-variant="subtle"] {
    border: 1px solid transparent;
    background: var(--color-bg-subtle);
    color: var(--color-text-btn-primary);
  }
  .action-btn[data-variant="subtle"]:hover {
    background: var(--color-bg-hover);
  }

  .action-btn[data-variant="subtle"] .left-icon {
    color: var(--color-text-btn-primary-subtle);
  }

  /* 3. Destructive */
  .action-btn[data-variant="destructive"]  {
    color: var(--color-text-red);
    background: var(--color-bg-red);
  }
  .action-btn[data-variant="destructive"]:hover {
    background: var(--color-bg-red-hover);
  }
  .action-btn[data-variant="destructive"] .btn-content-description {
    color: var(--red-500);
  }

  /* 4. Brand */
  .action-btn[data-variant="brand"] {
    background: var(--color-bg-brand);
    color: var(--color-text-btn-brand);
  }
  .action-btn[data-variant="brand"]:hover {
    background: var(--color-bg-brand-hover);
  }

  .action-btn[data-variant="brand"] .btn-content-description {
    color: var(--color-text-inverse-muted);
  }

  /* 5. Primary */
  .action-btn[data-variant="primary"] {
    background: var(--color-bg-primary);
    color: var(--color-text-btn-primary);
  }
  .action-btn[data-variant="primary"]:hover {
    background: var(--color-bg-hover);
  }

  .action-btn[data-variant="primary"] .left-icon {
    color: var(--color-text-btn-primary-subtle);
  }
</style>
