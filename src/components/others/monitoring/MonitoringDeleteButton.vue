<template>
  <icon-button
      v-if="props.isActive"
      :icon="props.icon"
      :variant="ICON_BTN_VARIANT.DESTRUCTIVE"
      border-radius="2xs"
      icon-size="25px"
      @click.stop="$emit('delete')"
  />

  <!-- Opens a dialog to delete a monitoring item  -->

</template>

<script setup lang="ts">
  import { icons } from "../../../assets/icons/icons"
  import { ICON_BTN_VARIANT } from "../../../constants/components/buttons"

  import IconButton from "../../buttons/IconButton.vue"

  // INTERFACES
  interface DeleteButtonProps {
    isActive?: boolean
    icon?: string
  }

  // PROPS WITH DEFAULTS
  const props = withDefaults(defineProps<DeleteButtonProps>(), {
    isActive: true,
    icon: icons["delete-bin-line"]
  })

</script>

<style scoped></style>