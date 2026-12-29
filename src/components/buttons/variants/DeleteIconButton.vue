<template>
  <icon-button
      v-if="props.isActive"

      class="delete-icon"

      :icon="props.icon"
      :variant="ICON_BTN_VARIANT.DESTRUCTIVE"
      :border-radius="props.borderRadius"
      :icon-size="props.iconSize"

      @click.stop="$emit('delete')"
  />
</template>

<script setup lang="ts">
  import { iconLine } from "../../../assets/icons/iconLine"
  import { ICON_BTN_VARIANT } from "../../../constants/components/buttons"
  import { BORDER_RADIUS } from "../../../constants/sysStylish"

  import type { BorderSize, ComponentSize } from "../../../types/sysStylish"

  import IconButton from "../IconButton.vue"

  // INTERFACES
  interface DeleteButtonProps {
    isActive?: boolean
    icon?: string
    iconSize?: ComponentSize
    borderRadius?: BorderSize
  }

  // PROPS WITH DEFAULTS
  const props = withDefaults(defineProps<DeleteButtonProps>(), {
    isActive: true,
    icon: iconLine["delete-bin"],
    iconSize: "20px",
    borderRadius: BORDER_RADIUS.EXTRA_SMALL_1
  })
</script>

<style scoped></style>