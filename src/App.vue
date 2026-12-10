<template>
  <!-- Rendering Views -->
    <router-view v-slot="{ Component }">
      <transition name="page-transition" mode="out-in" appear>
        <component :is="Component" />
      </transition>
    </router-view>

    <!-- Global Components -->
    <app-snackbar
        :isActive="isSnackvarActive"
        :message="snackbarData.message"
        :type="snackbarData.type || undefined"
        @click="clearSnackar"
    />

   <app-overlay />

    <app-modal
        :isOpen="isConfirmPopupOpen"
        :popupRef="confirmPopupRef"
        :title="confirmPopupTitle"
        :message="confirmPopupMessage"
        @cancel="confirmPopupClose"
        @confirm="confirmPopupHandleSubmit"
    />

    <pwa-update-prompt />
</template>

<style scoped>
  .page-transition-enter-active,
  .page-transition-leave-active {
    transition:
        transform 0.35s cubic-bezier(0.32, 0.72, 0, 1),
        opacity 0.25s ease;
  }

  .page-transition-enter-from {
    opacity: 0;
    transform: translateX(40px);
  }

  .page-transition-leave-to {
    opacity: 0;
    transform: translateX(-20px);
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
  import PwaUpdatePrompt from "./components/layout/PWAUpdatePrompt.vue"
  import AppSnackbar from "./components/layout/AppSnackbar.vue"
  import AppOverlay from "./components/layout/AppOverlay.vue"
  import AppModal from "./components/layout/AppModal.vue"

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