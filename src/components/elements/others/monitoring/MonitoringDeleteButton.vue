<template>
  <icon-button
      v-if="props.isActive"

      class="delete-icon"

      :icon="props.icon"
      :variant="ICON_BTN_VARIANT.DESTRUCTIVE"
      border-radius="xs"
      icon-size="20px"

      @click.stop="$emit('delete')"
  />
</template>

<script setup lang="ts">
  import { iconLine } from "../../../../assets/icons/iconLine"
  import { ICON_BTN_VARIANT } from "../../../../constants/components/buttons"

  import IconButton from "../../../buttons/IconButton.vue"

  // INTERFACES
  interface DeleteButtonProps {
    isActive?: boolean
    icon?: string
  }

  // PROPS WITH DEFAULTS
  const props = withDefaults(defineProps<DeleteButtonProps>(), {
    isActive: true,
    icon: iconLine["delete-bin"]
  })
</script>

<style scoped></style>