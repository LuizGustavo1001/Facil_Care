<template>
  <div class="update-card flex flex-column gap-15 align-center justify-center flex-grow-1">
    <IconWithBackground :icon="props.icon" size="50px" :color="props.iconColor" />

    <p class="text-center medium-weight">{{ props.text }}!</p>

    <ActionButton
        :tag="BUTTON_TAGS.BUTTON"
        :title="utils.getTranslate(`utils.understood`)"
        :leftIcon="icons['chevron-left']"
        :padding="BUTTON_PADDING.LARGE"
        @click="navigation.handleReturn"
    />
  </div>
</template>

<style scoped>

</style>

<script setup lang="ts">
  import { icons } from "../../assets/icons/icons"
  import { BUTTON_COLORS, BUTTON_PADDING, BUTTON_TAGS } from "../../constants/components/buttons"

  import { useUtils } from "../../composables/useUtils"
  import { useNavigation } from "../../composables/useNavigation"

  import type { ButtonColor } from "../../types/components/buttons"

  import IconWithBackground from "../icons/IconWithBackground.vue"
  import ActionButton from "../buttons/ActionButton.vue"

  // COMPOSABLES
  const utils = useUtils()
  const navigation = useNavigation()

  interface UpdateCardProps {
    icon?: string
    iconColor?: ButtonColor
    text: string
  }

  const props = withDefaults(defineProps<UpdateCardProps>(), {
    icon: icons["user-smile-fill"],
    iconColor: BUTTON_COLORS.GREEN
  })
</script>
