<template>
  <header
      class="app-header flex justify-center align-center gap-05 sticky"

      :data-type="computedType"
      :data-variant="computedVariant"
  >
    <!-- App Header -->
    <div class="flex align-center gap-05 flex-grow-1">
      <!-- Left AppIcon -->

      <!-- 1. Return Button -->
      <template v-if="computedType === HEADER_TYPE.DEFAULT">
        <icon-button
            :icon="icons['chevron-left']"
            size="25px"

            :border-radius="BORDER_RADIUS.FULL"
            :variant="ICON_BTN_VARIANT.SUBTLE"

            @click="navigation.handleReturn"
        />
      </template>

      <!-- 2. Page AppIcon -->
      <template v-if="computedType === HEADER_TYPE['NO_BUTTON']">
        <icon-with-background
            :icon="props.leftIcon"
            :color="currentScheme"
            size="22px"
        />
      </template>

      <!-- Page Title -->
      <h2 class="title flex-grow-1 truncate-single bold-weight">
        <slot>
          {{ props.title }}
        </slot>
      </h2>
    </div>

    <!-- Notifications Menu -->
    <div class="relative">
      <icon-button
          v-if="props.hasNotifications"

          :tag="BUTTON_TAG.BUTTON"
          :icon="iconLine['notification']"
          size="25px"
          :variant="computedVariant === 'transparent'
            ? ICON_BTN_VARIANT.SUBTLE
            : ICON_BTN_VARIANT.TRANSPARENT
          "

          @click="toggleNotifications"
      />

      <app-notifications-menu
        :isOpen="isNotificationsOpen"
        @close="isNotificationsOpen = false"
      />
    </div>
  </header>
</template>

<script setup lang="ts">
  import { computed, ref } from "vue"

  import { icons } from "../../assets/icons/icons"
  import { iconLine } from "../../assets/icons/iconLine"

  import { currentScheme } from "../../composables/useColorScheme"
  import { useNavigation } from "../../composables/useNavigation"

  import type { AppHeaderType, AppHeaderVariant } from "../../types/components/layout"

  import { HEADER_TYPE, HEADER_VARIANT } from "../../constants/components/layouts"
  import { ICON_BTN_VARIANT } from "../../constants/components/buttons"
  import { BUTTON_TAG } from "../../constants/components/tags"
  import { BORDER_RADIUS } from "../../constants/sysStylish"

  import IconButton from "../buttons/IconButton.vue"
  import AppNotificationsMenu from "./AppNotificationsMenu.vue"
  import IconWithBackground from "../icons/IconWithBackground.vue"

  // TYPES & INTERFACES
  interface Props {
    title?: string
    leftIcon?: string
    type?: AppHeaderType
    hasNotifications?: boolean
    variant?: AppHeaderVariant
  }

  // PROPS DEFAULT VALUES
  const props = withDefaults(defineProps<Props>(), {
    leftIcon: "",
    type: HEADER_TYPE.DEFAULT,
    hasNotifications: false,
    variant: HEADER_VARIANT.SUBTLE,
  })

  // COMPOSABLES
  const navigation = useNavigation()

  // STATES
  const isNotificationsOpen = ref<boolean>(false)

  // FUNCTIONS
  const toggleNotifications = (): void => {
    isNotificationsOpen.value = !isNotificationsOpen.value
  }

  const computedType = computed<AppHeaderType>(() => {
    return Object.values(HEADER_TYPE).includes(props.type)
        ? props.type
        : HEADER_TYPE.DEFAULT
  })

  const computedVariant = computed<AppHeaderVariant>(() => {
    return Object.values(HEADER_VARIANT).includes(props.variant)
        ? props.variant
        : HEADER_VARIANT.SUBTLE
  })
</script>

<style scoped>
  .app-header {
    top: 0;
    padding-inline: var(--spacing-md);
    padding-block: var(--spacing-sm);

    z-index: 1;
  }

  .title {
    font-family: var(--font-condensed);
  }

  /* VARIANTS */
  /* 1. Transparent */
  .app-header[data-variant="transparent"] {
    background: transparent;
    color: var(--color-text-primary);
  }

  /* 2. Subtle */
  .app-header[data-variant="subtle"] {
    background: var(--color-bg-primary);
  }
</style>