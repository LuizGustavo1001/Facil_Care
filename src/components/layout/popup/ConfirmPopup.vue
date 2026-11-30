<template>
  <AppPopup class="confirm-popup" :isOpen="isOpen" :popupRef="popupRef">
    <!-- Confirm Popup -->

    <!-- Header -->
    <template #header>
      <h2 class="semi-bold-weight"> {{ title }} </h2>
    </template>

    <!-- Main Message -->
    <template v-if="message" #main>
      <div class="confirm-message">
        <p> {{ message }} </p>
      </div>
    </template>

    <!-- Buttons -->
    <template #footer>
      <div class="popup-btns flex align-center gap-1">
        <ActionButton
          :title="cancelLabelText"
          :tag="BUTTON_TAGS.BUTTON"
          :type="BUTTON_TAGS.BUTTON"
          :variant="ACTION_BUTTON_VARIANTS.DESTRUCTIVE"
          :alignCenter="true"
          @click="handleCancel"
        />

        <ActionButton
          :title="confirmLabelText"
          :tag="BUTTON_TAGS.BUTTON"
          :variant="ACTION_BUTTON_VARIANTS.SUBTLE"
          :alignCenter="true"
          @click="handleConfirm($event)"
        />
      </div>
    </template>
  </AppPopup>
</template>

<style scoped>
  .popup-btns {
    align-self: flex-end;
    margin-top: 1em;
  }
  .popup-btns .action-btn {
    min-width: 100px;
  }
</style>

<script setup lang="ts">
  import { computed } from "vue"
  import type { Ref } from "vue"

  import { useUtils } from "../../../composables/useUtils"
  import type { DOMReference } from "../../../types/components/appPopup"
  import { ACTION_BUTTON_VARIANTS, BUTTON_PADDING, BUTTON_TAGS } from "../../../constants/components/appButtons"

  import AppPopup from "./AppPopup.vue"
  import ActionButton from "../../buttons/ActionButton.vue"

  // TYPES & INTERFACES
  interface Props {
    isOpen: boolean
    title?: string
    message?: string | null
    confirmLabel?: string
    cancelLabel?: string
    popupRef: Ref<DOMReference>
  }

  // COMPOSABLES
  const utils = useUtils()

  // PROPS DEFAULT VALUES
  const props = withDefaults(defineProps<Props>(), {
    title: "",
    message: null,
    confirmLabel: "",
    cancelLabel: ""
  })

  // EMITS
  const emit = defineEmits<{
    confirm: [event: MouseEvent]
    cancel: []
  }>()

  // FUNCTIONS
  const handleCancel = (): void => {
    emit("cancel")
  }

  const handleConfirm = (event: MouseEvent): void => {
    emit("confirm", event)
  }

  const confirmLabelText = computed(() => {
    return props.confirmLabel === ""
        ? utils.getTranslate("utils.yes")
        : props.confirmLabel
  })

  const cancelLabelText = computed(() => {
    return props.cancelLabel === ""
        ? utils.getTranslate("utils.no")
        : props.cancelLabel
  })
</script>