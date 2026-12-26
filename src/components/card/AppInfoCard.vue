<template>
  <div
      class="info-card flex flex-column gap-15 flex-grow-1"
      :class="computedAlignCenterBox"
  >
      <div class="hero flex flex-column align-center gap-05">
        <icon-with-background
            :icon="props.icon"
            :color="computedColor"
            size="50px"
        />

        <h2
          v-if="computedTitle"
          class="info-card-title"
        > {{ computedTitle }}</h2>
      </div>

      <action-button
          :title="computedButtonLabel"
          :border-radius="'full'"
          :tag="BUTTON_TAG.BUTTON"
          :padding="BUTTON_PADDING.LARGE"
          :align-center="true"
          @click="navigation.handleReturn"
      />
  </div>
</template>

<script setup lang="ts">
  /**
   * @file AppInfoCard.vue
   * @author FacilCare Development Team
   *
   * @description
   * A reusable card to display information at
   * the center of a container. Includes an icon
   * to represent better the information.
   *
   * @example
   * <app-info-card
   *    v-else
   *    title-code="successDelete"
   *  />
   */

  import { computed } from "vue"

  import { icons } from "../../assets/icons/icons"

  import { BUTTON_TAG } from "../../constants/components/tags"
  import { BUTTON_COLOR, BUTTON_PADDING } from "../../constants/components/buttons"
  import { INFO_CARD_TYPE } from "../../constants/components/layouts"

  import { useNavigation } from "../../composables/useNavigation"
  import { useUtils } from "../../composables/useUtils"

  import type { InfoCardCode, InfoCardType } from "../../types/components/layout"
  import type { ButtonColor } from "../../types/components/buttons"

  import IconWithBackground from "../icons/IconWithBackground.vue"
  import ActionButton from "../buttons/ActionButton.vue"

  // COMPOSABLES
  const navigation = useNavigation()
  const utils = useUtils()

  // INTERFACES
  interface InfoCardProps {
    icon?: string
    titleCode?: InfoCardCode | string
    type?: InfoCardType

    buttonLabel?: string

    alignCenter?: boolean
  }

  // PROPS WITH DEFAULTS
  const props = withDefaults(defineProps<InfoCardProps>(), {
    icon: icons["logo-line"],
    titleCode: "p2pDone",
    type: INFO_CARD_TYPE.SUCCESS,

    buttonLabel: "",

    alignCenter: true
  })

  // COMPUTED
  const computedAlignCenterBox = computed(() => {
    return props.alignCenter
        ? "align-center justify-center"
        : ""
  })

  const computedTitle = computed(() => {
    const translated = utils.getTranslate(`infoCardMessages.${props.titleCode}.title`)

    return translated
        ? translated
        : props.titleCode
  })

  const computedButtonLabel = computed(() => {
    utils.getTranslate(`utils.understood`)

    const translated = utils.getTranslate(`infoCardMessages.${props.titleCode}.buttonLabel`)

    return translated
        ? translated
        : utils.getTranslate(`utils.understood`)
  })

  const computedColor = computed<ButtonColor>(() => {
    switch (props.type) {
      case "error": return BUTTON_COLOR.RED
      case "info": return BUTTON_COLOR.BLUE
      case "warning": return BUTTON_COLOR.YELLOW
      default: return BUTTON_COLOR.GREEN
    }
  })
</script>

<style scoped></style>