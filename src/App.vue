<template>
  <!-- Rendering Views -->
    <routerView v-slot="{ Component }">
      <transition name="page-transition" mode="out-in">
        <component :is="Component" />
      </transition>
    </routerView>

    <!-- Global Components -->
    <Snackbar
        :isActive="isSnackvarActive"
        :message="snackbarData.message"
        :type="snackbarData.type || undefined"
        @click="clearSnackar"
    />

   <AppOverlay />

    <ConfirmPopup
        :isOpen="isConfirmPopupOpen"
        :popupRef="confirmPopupRef"
        :title="confirmPopupTitle"
        :message="confirmPopupMessage"
        @cancel="confirmPopupClose"
        @confirm="confirmPopupHandleSubmit"
    />

    <PwaUpdatePrompt />
</template>

<style scoped>
  .page-transition-enter-active,
  .page-transition-leave-active {
    transition: all 0.2s ease-out;
  }

  .page-transition-enter-from,
  .page-transition-leave-to {
    opacity: 0;
  }
</style>

<script setup>
  import { RouterView } from 'vue-router'

  import { onMounted } from "vue"
  import { useTheme } from "./composables/useTheme"
  import { useLanguage } from "./composables/useLanguage"
  import { usePersistentStorage } from "./composables/usePersistentStorage"
  import { useUnitSystem } from "./composables/useUnitSystem"
  import { useSnackbar } from "./composables/components/useSnackbar.ts"
  import { useConfirmPopup } from "./composables/components/useConfirmPopup.ts"

  import NotificationController from "./controllers/NotificationController"
  import WeeklyMedicineAdministrationController from "./controllers/WeeklyMedicineAdministrationController.ts"
  import PwaUpdatePrompt from "./components/features/PWAUpdatePrompt.vue"
  import Snackbar from "./components/feedback/Snackbar.vue"
  import AppOverlay from "./components/layout/AppOverlay.vue"
  import ConfirmPopup from "./components/layout/popup/ConfirmPopup.vue"

  // CONTROLLERS
  const notificationsController = new NotificationController()

  // COMPOSABLES
  const { initToggleTheme } = useTheme()
  const { initLanguage } = useLanguage()
  const { initUnitSystem } = useUnitSystem()
  const { requestPersistence } = usePersistentStorage()
  const medicineAdministrationController = new WeeklyMedicineAdministrationController()

  const {
    data: snackbarData,
    isActive: isSnackvarActive,
    clear: clearSnackar
  } = useSnackbar()

  const {
    isOpen: isConfirmPopupOpen,
    popupRef: confirmPopupRef,
    title: confirmPopupTitle,
    message: confirmPopupMessage,
    close: confirmPopupClose,
    handleSubmit: confirmPopupHandleSubmit,
  } = useConfirmPopup()

  // MOUNTED || UNMOUNTED
  onMounted(async () => {
    initToggleTheme()
    initLanguage()
    initUnitSystem()

    await requestPersistence()
    await notificationsController.removeOlds()
    await medicineAdministrationController.clearPreviousWeek()
  })
</script>