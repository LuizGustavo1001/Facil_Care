<template>
  <app-button
    v-bind="baseProps"
    class="card-button flex flex-column gap-03"

    :data-variant="buttonServices.getVariantClass(props.variant)"
  >
    <template v-if="props.topIcon" #leftBox>
      <icon-with-background
          class="top-icon"

          :icon="props.topIcon"
          :size="props.topIconSize"
          :color="props.topIconColor"
      />
    </template>

    <!-- Text -->
    <template v-if="props.title" #middleBox>
      <p
          v-if="props.title"
          class="btn-text btn-text-title truncate-multi medium-weight flex-grow-1"
          :style="[props.titleFontSize]"
      >
        {{ props.title }}
      </p>

      <p
          v-if="props.description"
          class="btn-text-description truncate-multi flex-grow-1 text-muted"
          :style="[props.descriptionFontSize]"
      >
        {{ props.description }}
      </p>
    </template>
  </app-button>
</template>

<script setup lang="ts">
  /**
   * @file CardButton.vue
   * @author FacilCare Development Team
   *
   * @description
   * A reusable and customizable action card to display content
   * and execute actions.
   *
   * @example
   *  <card-button
   *      v-for="button in category.buttons"
   *      :key="button.id"
   *
   *      :tag="BUTTON_TAG.ROUTER"
   *      :to="button.href"
   *
   *      :title="getButtonTitle(button.id)"
   *      :top-icon="button.iconFill"
   *      :top-icon-color="button.color"
   *
   *      :variant="ACTION_BUTTON_VARIANT.SUBTLE"
   *      :shadow-focus="true"
   *  />
   */

  import { computed } from "vue"

  import { useButton } from "../../../composables/components/useButton"
  import type { AppButtonProps, CardButtonProps } from "../../../interfaces/components/IButton"

  import { BUTTON_FONT_SIZE } from "../../../constants/components/buttons"
  import { BORDER_RADIUS } from "../../../constants/sysStylish"

  import IconWithBackground from "../../icons/IconWithBackground.vue"
  import AppButton from "../AppButton.vue"

  // COMPOSABLES
  const buttonServices = useButton()

  // PROPS DEFAULT VALUES
  const baseProps = computed<AppButtonProps>(() => ({
    tag: props.tag,

    to: props.to,
    target: props.target,

    borderRadius: BORDER_RADIUS.MEDIUM,

    alignCenter: props.alignCenter,
    shadowFocus: props.shadowFocus
  }))

  const props = withDefaults(defineProps<CardButtonProps>(), {
    variant: "subtle",

    topIcon: "",
    topIconSize: "20px",
    topIconColor: "blue",

    titleFontSize: () => BUTTON_FONT_SIZE.LARGE,
    descriptionFontSize: () => BUTTON_FONT_SIZE.SMALL,

    title: "",
    description: ""
  })
</script>

<style scoped>
  .card-button {
    padding: var(--spacing-md);
    align-items: flex-start;

    width: 250px;
    max-width: calc(100dvw - var(--spacing-xl));
  }

  .card-button .btn-text {
    color: inherit;
  }

  .card-button .icon-with-bg {
    margin-bottom: 0.3em;
  }

  @media(max-width: 768px) {
    .card-button  {
      width: 100%;
    }
  }

  /* VARIANTS */

  /* 1. Subtle */
  .card-button[data-variant="subtle"] {
    background: var(--color-bg-subtle);
  }

  .card-button[data-variant="subtle"]:hover {
    background: var(--color-bg-hover);
  }

  /* 2. Transparent */
  .card-button[data-variant="transparent"] {
    background: transparent;
  }

  .card-button[data-variant="transparent"]:hover {
    background: var(--color-bg-hover);
  }

  /* 3. Primary */
  .card-button[data-variant="primary"] {
    background: var(--color-bg-primary);
  }
  .card-button[data-variant="primary"]:hover {
    background: var(--color-bg-hover);
  }
</style>
