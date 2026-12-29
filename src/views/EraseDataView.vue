<template>
  <div class="view regular">
    <!-- Erase Data View -->

    <app-header :title="utils.getPageTitle(SYS_PAGE['ERASE'])" />

    <main class="main regular">
      <!-- Reset Confirmation Section -->
      <section v-if="!dataGotReset" class="main-section center text-center align-center gap-15">

        <div class="section-title-container flex flex-column gap-1">
          <div class="flex flex-column gap-05 align-center">
            <icon-with-background
                :icon="pages[SYS_PAGE.ERASE].iconFill"
                size="40px"
                :color="BUTTON_COLOR.RED"
            />

            <h1>
              {{ utils.getTranslate(`views.eraseData.categories.erase.title`) }}
            </h1>
          </div>
          <div class="section-description flex flex-column gap-03">
            <p v-for="(desc, index) in tm('views.eraseData.categories.erase.regularSubtitles')" :key="index" class="text-muted">
              {{ desc }}.
            </p>

            <p v-for="(desc, index) in tm('views.eraseData.categories.erase.destructiveSubtitles')" :key="index" class="text-destructive">
              {{ desc }}.
            </p>
          </div>
        </div>

        <action-button
            :tag="BUTTON_TAG.BUTTON"
            :leftIcon="iconFill['warning-circle']"
            :title="utils.getTranslate('views.eraseData.categories.erase.buttons[0]')"
            :padding="BUTTON_PADDING.LARGE"
            :variant="ACTION_BUTTON_VARIANT.DESTRUCTIVE"
            @click.stop="handleClick"
        />
      </section>

      <!-- Reset Successfully Section -->
      <app-info-card
        v-else
        title-code="successDelete"
      />
    </main>
  </div>
</template>

<style scoped></style>

<script setup lang="ts">
  import { ref } from "vue"

  import { pages } from "../locales/projectConfig"
  import { iconFill } from "../assets/icons/iconFill"

  import { useI18n } from "vue-i18n"
  import { useUtils } from "../composables/useUtils"
  import { useSnackbar } from "../composables/components/useSnackbar"
  import { useConfirmPopup } from "../composables/components/useConfirmPopup"

  import type { WarningCode } from "../types/components/layout"

  import DatabaseController from "../controllers/DatabaseController"

  import { ACTION_BUTTON_VARIANT, BUTTON_COLOR, BUTTON_PADDING } from "../constants/components/buttons"
  import { SYS_PAGE } from "../constants/sysPages"
  import { BUTTON_TAG } from "../constants/components/tags"

  import AppHeader from "../components/layout/AppHeader.vue"
  import ActionButton from "../components/buttons/ActionButton.vue"
  import IconWithBackground from "../components/icons/IconWithBackground.vue"
  import AppInfoCard from "../components/card/AppInfoCard.vue"

  // COMPOSABLES
  const { tm } = useI18n()
  const confirmPopup = useConfirmPopup()
  const utils = useUtils()
  const snackbar = useSnackbar()

  // STATES
  const dataGotReset = ref<boolean>(false)

  // CONTROLLERS
  const databaseController = new DatabaseController()

  // FUNCTIONS
  const handleClick = async (): Promise<void> => {
    const titleKey = `confirmPopupTemplates.resetData.title`

    let title = utils.getTranslate(titleKey) + "?"

    confirmPopup.open(title, null, () => resetData())
  }

  const resetData = async (): Promise<void> => {
    const result = await databaseController.resetAllData()

    if(result.success) {
      dataGotReset.value = true
    }

    if(result.code) {
      snackbar.open(result.code as WarningCode)
    }
  }
</script>