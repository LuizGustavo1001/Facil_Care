<template>
  <app-dialog
      class="confirm-popup"
      :isOpen="props.isOpen"
      :popupRef="props.popupRef"
  >
    <!-- Confirm Popup -->

    <!-- Header -->
    <template #header>
      <h2 class="semi-bold-weight">{{ title }}</h2>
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
        <action-button
          :tag="BUTTON_TAG.BUTTON"
          :type="BUTTON_TAG.BUTTON"

          :title="cancelLabelText"

          :variant="ACTION_BUTTON_VARIANT.DESTRUCTIVE"
          :alignCenter="true"

          @click="handleCancel"
        />

        <action-button
            :tag="BUTTON_TAG.BUTTON"

            :title="confirmLabelText"

            :variant="ACTION_BUTTON_VARIANT.SUBTLE"
            :alignCenter="true"

            @click="handleConfirm($event)"
        />
      </div>
    </template>
  </app-dialog>
</template>

<script setup lang="ts">
  import { computed } from "vue"

  import { useUtils } from "../../composables/useUtils"
  import type { PopupRefHolder } from "../../interfaces/components/IPopup"

  import { ACTION_BUTTON_VARIANT } from "../../constants/components/buttons"
  import { BUTTON_TAG } from "../../constants/components/tags"

  import AppDialog from "./popup/AppDialog.vue"
  import ActionButton from "../buttons/ActionButton.vue"

  // TYPES & INTERFACES
  interface Props {
    isOpen: boolean
    title?: string
    message?: string | null
    confirmLabel?: string
    cancelLabel?: string
    popupRef: PopupRefHolder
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

<style scoped>
  .popup-btns {
    align-self: flex-end;
    margin-top: 1em;
  }
  .popup-btns .action-btn {
    min-width: 100px;
  }
</style>