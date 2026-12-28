<template>
  <app-button
      v-bind="baseProps"
      class="action-btn-colorful flex align-center gap-1"

      :style="[props.padding]"
      :data-color="props.color"
  >
    <!-- Left Icon -->
    <template v-if="props.leftIcon" #leftBox>
      <app-icon
          class="left-icon"

          :icon="props.leftIcon"
          :size="props.leftIconSize"

          :bg-color="props.color"

          :padding="PADDING_SIZE.EXTRA_SMALL_1"
          :border-radius="props.leftIconBorderRadius"
      />
    </template>

    <!-- Text -->
    <template v-if="props.title" #middleBox>
      <div class="btn-text flex flex-column gap-03 width-full">
        <p
            v-if="props.title"

            class="btn-text-title truncate-multi medium-weight width-full"
            :style="[props.titleFontSize]"
        >
          {{ props.title }}
        </p>

        <p
            v-if="props.description"

            class="btn-text-description truncate-multi text-muted width-full"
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
   * @file ActionButtonColorful.vue
   * @author FacilCare Development Team
   *
   * @description
   * A reusable and customizable action button component
   * with a **colorful left icon**.
   *
   * @example
   * <action-button-colorful
   *   tag="button"
   *   variant="subtle"
   *   color="red"
   *   :left-icon="icons.logo"
   *   :right-icon="icons['chevron-right']"
   *   title="Button title here"
   *   description="Button description here"
   * />
   */

  import { computed } from "vue"
  import { BUTTON_COLOR, BUTTON_FONT_SIZE, BUTTON_PADDING } from "../../constants/components/buttons"
  import { BORDER_RADIUS, PADDING_SIZE } from "../../constants/sysStylish"

  import type { AppButtonProps, ColorfulButtonProps } from "../../interfaces/components/IButton"

  import AppIcon from "../icons/AppIcon.vue"
  import AppButton from "./AppButton.vue"

  // PROPS DEFAULT VALUES
  const baseProps = computed<AppButtonProps>(() => ({
    tag: props.tag,

    to: props.to,
    target: props.target,

    borderRadius: props.borderRadius,

    alignCenter: props.alignCenter,
    shadowFocus: props.shadowFocus
  }))

  const props = withDefaults(defineProps<ColorfulButtonProps>(), {
    color: BUTTON_COLOR.BLUE,

    leftIcon: "",
    rightIcon: "",

    borderRadius: BORDER_RADIUS.NONE,
    padding: () => BUTTON_PADDING.MEDIUM,

    leftIconSize: "20px",
    rightIconSize: "20px",

    leftIconBorderRadius: BORDER_RADIUS.SMALL,

    titleFontSize: () => BUTTON_FONT_SIZE.MEDIUM,
    descriptionFontSize: () => BUTTON_FONT_SIZE.SMALL,

    title: "",
    description: ""
  })
</script>

<style scoped>
  .action-btn-colorful {
    padding: var(--spacing-sm) var(--spacing-sm);

    background: var(--color-bg-subtle);
    color: inherit;

    border: 2px solid transparent;
  }

  .action-btn-colorful .right-icon {
    color: var(--color-text-primary-muted);
  }

  /* VARIANTS */

  /* 1. Subtle */
  .action-btn-colorful[data-variant="subtle"] {
    background: var(--color-bg-subtle);
  }
  /* 2. Primary */
  .action-btn-colorful[data-variant="primary"]{
    background: var(--color-bg-primary);
  }

  /* COLOR VARIANTS */
  /* 1. Blue */
  .action-btn-colorful[data-color="blue"] .left-icon-wrapper {
    background-color: var(--color-bg-blue);
    color: var(--color-text-blue);
  }
  .action-btn-colorful[data-color="blue"]:hover {
    border-color: var(--color-bg-blue);
  }

  /* 2. Orange */
  .action-btn-colorful[data-color="orange"] .left-icon-wrapper {
    background-color: var(--color-bg-orange);
    color: var(--color-text-orange);
  }
  .action-btn-colorful[data-color="orange"]:hover {
    border-color: var(--color-bg-orange);
  }

  /* 3. Red */
  .action-btn-colorful[data-color="red"] .left-icon-wrapper {
    background-color: var(--color-bg-red);
    color: var(--color-text-red);
  }
  .action-btn-colorful[data-color="red"]:hover {
    border-color: var(--color-bg-red);
  }

  /* 4. Green */
  .action-btn-colorful[data-color="green"] .left-icon-wrapper {
    background-color: var(--color-bg-green);
    color: var(--color-text-green);
  }
  .action-btn-colorful[data-color="green"]:hover {
    border-color: var(--color-bg-green);
  }

  /* 5. Yellow */
  .action-btn-colorful[data-color="yellow"] .left-icon-wrapper {
    background-color: var(--color-bg-yellow);
    color: var(--color-text-yellow);
  }
  .action-btn-colorful[data-color="yellow"]:hover {
    border-color: var(--color-bg-yellow);
  }

  /* 6. Purple */
  .action-btn-colorful[data-color="purple"] .left-icon-wrapper {
    background-color: var(--color-bg-purple);
    color: var(--color-text-purple);
  }
  .action-btn-colorful[data-color="purple"]:hover {
    border-color: var(--color-bg-purple);
  }
</style>
