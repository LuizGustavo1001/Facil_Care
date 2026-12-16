<template>
  <template v-if="isRouterReady">

    <!-- Rendering Views -->
    <div class="page-viewport">
      <router-view v-slot="{ Component }">
        <transition name="page-transition" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </div>

    <!-- Global Components -->
    <app-snackbar
        :isActive="isSnackvarActive"
        :message="snackbarData.message"
        :type="snackbarData.type as SnackbarType"

        @click.stop="clearSnackbar"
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

    <transition name="nav-bar-transition" mode="out-in" appear>
      <app-nav-bar
          v-if="isMainPage(currentPage)"
          :activeItem="mainNavigationBar.find(page => page.id === currentPage)?.id"
      />

      <app-footer
          v-else
          :page="isRegisterPage
              ? ''
              : currentPage
          "
      />
    </transition>
  </template>
</template>

<style>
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

  .page-viewport {
    position: relative;
    width: 100%;
    min-height: 100dvh;
    overflow-x: clip;
  }

  .nav-bar-transition-enter-active {
    transition:
        opacity 0.32s cubic-bezier(0.16, 1, 0.3, 1),
        transform 0.32s cubic-bezier(0.16, 1, 0.3, 1);
    will-change: opacity, transform;
  }

  .nav-bar-transition-leave-active {
    transition:
        opacity 0.18s cubic-bezier(0.4, 0, 1, 1),
        transform 0.18s cubic-bezier(0.4, 0, 1, 1);
    will-change: opacity, transform;
    pointer-events: none;
  }

  .nav-bar-transition-enter-from,
  .nav-bar-transition-leave-to {
    opacity: 0;
    transform: translate3d(0, 16px, 0) scale(0.96);
  }
</style>

<script setup lang="ts">
  import router from "./router/vueRoute"

  import { RouterView, useRoute } from 'vue-router'
  import { computed, onMounted, ref } from "vue"

  import { mainNavigationBar, pages } from "./locales/projectConfig"

  import { SYS_PAGE } from "./constants/sysPages"

  import { useTheme } from "./composables/useTheme"
  import { useLanguage } from "./composables/useLanguage"
  import { usePersistentStorage } from "./composables/usePersistentStorage"
  import { useUnitSystem } from "./composables/useUnitSystem"
  import { useSnackbar } from "./composables/components/useSnackbar"
  import { useConfirmPopup } from "./composables/components/useConfirmPopup"
  import { useColorScheme } from "./composables/useColorScheme"
  import { useScrollRestoration } from "vue-router/experimental"
  import { usePWATheme } from "./composables/usePWATheme"

  import type { SnackbarType } from "./types/components/layout"

  import NotificationController from "./controllers/NotificationController"
  import WeeklyMedicineAdministrationController from "./controllers/WeeklyMedicineAdministrationController"
  import PwaUpdatePrompt from "./components/layout/PWAUpdatePrompt.vue"
  import AppSnackbar from "./components/layout/AppSnackbar.vue"
  import AppOverlay from "./components/layout/AppOverlay.vue"
  import AppModal from "./components/layout/AppModal.vue"
  import AppNavBar from "./components/layout/AppNavBar.vue"
  import AppFooter from "./components/layout/AppFooter.vue"

  // CONTROLLERS
  const notificationsController = new NotificationController()

  // COMPOSABLES
  const { initToggleTheme } = useTheme()
  const { initColorScheme } = useColorScheme()
  const { initLanguage } = useLanguage()
  const { initUnitSystem } = useUnitSystem()
  const { requestPersistence } = usePersistentStorage()
  useScrollRestoration()

  const medicineAdministrationController = new WeeklyMedicineAdministrationController()

  const {
    data: snackbarData,
    isActive: isSnackvarActive,
    clear: clearSnackbar
  } = useSnackbar()

  const {
    isOpen: isConfirmPopupOpen,
    popupRef: confirmPopupRef,
    title: confirmPopupTitle,
    message: confirmPopupMessage,
    close: confirmPopupClose,
    handleSubmit: confirmPopupHandleSubmit,
  } = useConfirmPopup()

  const route = useRoute()

  const isRouterReady = ref(false)
  router.isReady().then(() => {
    isRouterReady.value = true
  })

  // COMPUTED
  const pagePath = computed<string[]>(() => {
    return route.path.split("/").filter(Boolean)
  })

  const currentPage = computed(() => {
    return pagePath.value.length > 0
        ? pagePath.value[pagePath.value.length -1]
        : pages.home.id
  })

  const isRegisterPage = computed(() => {
    return pagePath.value.includes(SYS_PAGE.REGISTER)
  })

  // FUNCTIONS
  const isMainPage = (path: string): boolean => {
    return !!mainNavigationBar.find(page => page.id === path)?.id
  }

  // MOUNTED || UNMOUNTED
  onMounted(async () => {
    initToggleTheme()
    initColorScheme()
    initLanguage()
    initUnitSystem()
    usePWATheme()

    await requestPersistence()
    await notificationsController.removeOlds()
    await medicineAdministrationController.clearPreviousWeek()
  })
</script>