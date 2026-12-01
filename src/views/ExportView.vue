<template>
  <div class="view regular">
    <!-- Export Data Options View -->
    <Snackbar
        :isActive="isSnackbarOpen"
        :message="snackbar.data.message"
        :type="snackbar.data.type || undefined"
        @click="snackbar.clear"
    />

    <AppHeader :title="utils.getPageTitle(PAGES['EXPORT'])" />

    <main class="main regular">
      <!-- 1. Export Via QR Code -->
      <section
          v-if="currentBackupType === PAGES.EXPORT_QR_CODE"
          class="main-section center text-center align-center gap-1"
      >
        <!-- QR Code Scanner -->
        <IconWithBackground
            :icon="pages[PAGES.EXPORT_QR_CODE].iconLine"
            :color="pages[PAGES.EXPORT_QR_CODE].color"
            size="50px"
        />

        <div class="section-title-container flex flex-column gap-05">
          <h1>{{ backup.getCategoryTitle("export",  currentBackupType) }}</h1>
          <p
              v-for="(text, index) of  backup.getSubTypeDescription('export', currentBackupType).regulars"
              :key="index"
              class="section-description text-muted"
          >
            {{ text }}.
          </p>

          <p
              v-for="(text, index) of  backup.getSubTypeDescription('export', currentBackupType).destructives"
              :key="index"
              class="section-description text-destructive"
          >
            {{ text }}.
          </p>
        </div>

        <!-- QR Code Hero -->
        <div class="section-hero flex flex-column gap-03 justify-center align-center text-center">
          <!-- Generate Button/Restart -->
          <div v-if="peerStatus === PEER_STATUS.IDLE" class="actions">
            <ActionButton
                :tag="BUTTON_TAGS.BUTTON"
                :variant="ACTION_BUTTON_VARIANTS.BRAND"
                :padding="BUTTON_PADDING.LARGE"
                :leftIcon="icons['qr-code-fill']"
                :title="backup.getActionLabel('export', PAGES.EXPORT_QR_CODE, 'generate')"
                @click="handleStartP2PSession"
            />
          </div>

          <div>
            <!-- Status: Waiting Conection -->
            <div v-if="peerStatus === PEER_STATUS.WAITING" class="qr-wrapper flex flex-column gap-1 align-center">
              <div v-if="isQRCodeGenerating" class="loading">{{ backup.getActionLabel('export', PAGES.EXPORT_QR_CODE, 'generating') }}...</div>

              <template v-else-if="qrCodeURL">
                <img :src="qrCodeURL" alt="QR Code" class="qr-image">
                <Badge
                    :text="backup.getActionLabel('export', PAGES.EXPORT_QR_CODE, 'awaiting')"
                    :color="BUTTON_COLORS.YELLOW"
                    :spacing="BUTTON_PADDING.SMALL"
                />
              </template>

              <ActionButton
                  :tag="BUTTON_TAGS.BUTTON"
                  :padding="BUTTON_PADDING.LARGE"
                  :variant="ACTION_BUTTON_VARIANTS.SUBTLE"
                  :leftIcon="icons['shut-down-line']"
                  :title="backup.getActionLabel('export', PAGES.EXPORT_QR_CODE, 'cancel')"
                  @click="handleCancelP2P"
              />
            </div>

            <!-- Status: Transferring -->
            <div v-if="peerStatus === PEER_STATUS.TRANSFERRING" class="status-wrapper">
              <Spinner />
              <Badge
                  :text="backup.getActionLabel('export', PAGES.EXPORT_QR_CODE, 'connectionEstablished')"
                  :color="BUTTON_COLORS.BLUE"
                  :spacing="BUTTON_PADDING.SMALL"
              />
            </div>

            <!-- Status: Done -->
            <div v-if="peerStatus === PEER_STATUS.DONE" class="status-wrapper">
              <IconWithBackground
                  :icon="icons['user-smile-fill']"
                  :color="BUTTON_COLORS.GREEN"
                  size="50px"
              />

              <p>{{ backup.getActionLabel('export', PAGES.EXPORT_QR_CODE, 'done') }}!</p>

              <ActionButton
                  :tag="BUTTON_TAGS.BUTTON"
                  :variant="ACTION_BUTTON_VARIANTS.SUBTLE"
                  :padding="BUTTON_PADDING.LARGE"
                  :title="utils.getTranslate('utils.back')"
                  @click="navigation.handleReturn"
              />
            </div>

            <!-- P2P Errors -->
            <Badge
                v-if="qrCodeError"
                :color="BUTTON_COLORS.RED"
                :text="snackbar.getWarningTitle(qrCodeError as WarningCode)"
            />

            <Badge
                v-if="peerError"
                :color="BUTTON_COLORS.RED"
                :text="snackbar.getWarningTitle(peerError as WarningCode)"
            />
          </div>
        </div>
      </section>

      <!-- 2. Export Via Backup File (JSON) -->
      <section
        v-else-if="currentBackupType === PAGES.EXPORT_JSON"
        class="main-section center text-center align-center gap-1"
      >
        <!-- Backup File Export Explanation -->
        <div class="section-title-container flex flex-column gap-05 align-center">
          <IconWithBackground
              :icon="pages[PAGES.EXPORT_JSON].iconLine"
              :color="pages[PAGES.EXPORT_JSON].color"
              size="50px"
          />

          <div class="section-title-container flex flex-column gap-05">
            <h1>{{ backup.getCategoryTitle("export",  currentBackupType) }}</h1>
            <p
                v-for="(text, index) of backup.getSubTypeDescription('export', currentBackupType).regulars"
                :key="index"
                class="section-description text-muted"
            >
              {{ text }}.
            </p>

            <p
                v-for="(text, index) of  backup.getSubTypeDescription('export', currentBackupType).destructives"
                :key="index"
                class="section-description text-destructive"
            >
              {{ text }}.
            </p>
          </div>
        </div>

        <div class="section-hero">
          <ActionButton
              :tag="BUTTON_TAGS.BUTTON"
              :padding="BUTTON_PADDING.LARGE"
              :title="isDexieExporting
                ? backup.getActionLabel('export', PAGES.EXPORT_JSON, 'exporting')
                : backup.getActionLabel('export', PAGES.EXPORT_JSON, 'download')"
              :leftIcon="isDexieExporting
                ? ''
                : icons['save-fill']"
              :aria-disabled="isDexieExporting"
              @click="handleDownloadJSON"
          />

          <!-- Errors -->
          <Badge
              v-if="dexieError"
              :color="BUTTON_COLORS.RED"
              :text="snackbar.getWarningTitle(dexieError as WarningCode)"
          />
        </div>
      </section>
    </main>

    <AppFooter page="export" />
  </div>
</template>

<style scoped>
  .status-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5em;
  }
</style>

<script setup lang="ts">
  import { computed, watch } from "vue"
  import { icons } from "../assets/icons/icons"
  import { pages } from "../locales/projectConfig"

  import { useDexieBackup } from "../composables/useDexieBackup"
  import { useRoute } from "vue-router"
  import { useSnackbar } from "../composables/components/useSnackbar"
  import { useQRCode } from "../composables/useQRCode"
  import { usePeerSync } from "../composables/usePeerSync"
  import { useUtils } from "../composables/useUtils"
  import { useNavigation } from "../composables/useNavigation"
  import { useBackup } from "../composables/components/useBackup"

  import { PAGES } from "../constants/sysPages"
  import { BUTTON_COLORS, BUTTON_PADDING } from "../constants/components/buttons"
  import { ACTION_BUTTON_VARIANTS, BUTTON_TAGS } from "../constants/components/buttons"
  import { PEER_STATUS } from "../constants/peerSync"

  import type { WarningCode } from "../types/components/feedback"
  import type { QRCodeError, QRCodeURL } from "../types/qrCode"
  import type { PeerStatus, PeerSyncError } from "../types/peerSync"
  import type { DexieError } from "../types/dexie"

  import AppHeader from "../components/layout/AppHeader.vue"
  import Snackbar from "../components/feedback/Snackbar.vue"
  import AppFooter from "../components/layout/AppFooter.vue"
  import ActionButton from "../components/buttons/ActionButton.vue"
  import Badge from "../components/elements/Badge.vue"
  import IconWithBackground from "../components/icons/IconWithBackground.vue"
  import Spinner from "../components/elements/Spinner.vue"

  // COMPOSABLES
  const utils = useUtils()
  const snackbar = useSnackbar()
  const qrCode = useQRCode()
  const p2p = usePeerSync()
  const route = useRoute()
  const dexieBackup = useDexieBackup()
  const navigation = useNavigation()
  const backup = useBackup()

  // COMPUTED PROPERTIES
  const isSnackbarOpen = computed<boolean>(() => snackbar.isActive.value)

  const isQRCodeGenerating = computed<boolean>(() => qrCode.isGenerating.value)
  const qrCodeError = computed<QRCodeError>(() => qrCode.error.value)
  const qrCodeURL = computed<QRCodeURL>(() => qrCode.URL.value)

  const peerStatus = computed<PeerStatus>(() => p2p.peerStatus.value)
  const peerError = computed<PeerSyncError>(() => p2p.peerError.value)

  const isDexieExporting = computed<boolean>(() => dexieBackup.isExporting.value)
  const dexieError = computed<DexieError>(() => dexieBackup.error.value)

  // COMPUTED PROPERTIES
  const currentBackupType = computed<string | null>(() => {
    return backup.getCurrentBackupType(route.params.type)
  })

  // FUNCTIONS

  // Starts P2P session and generate QR Code
  const handleStartP2PSession = async (): Promise<void> => {
    try {
      qrCode.clear()
      const id = await p2p.startHostSession()
      const importURL = `${window.location.origin}/backup/import?peerId=${id}`

      await qrCode.generate(importURL)
    } catch(err) {
      console.error('Error starting P2P:', err);
    }
  }

  // Cancels active P2P session
  const handleCancelP2P = (): void => {
    p2p.closeSession()
    qrCode.clear()
  }

  // Handles manual JSON file download
  const handleDownloadJSON = async(): Promise<void> => {
    const exportSuccess = await dexieBackup.exportToJSON()

    if(exportSuccess) {
      snackbar.open("exportJSONSuccess" as WarningCode)
    }
  }

  // WATCHERS
  watch([qrCode.error, p2p.peerError], ([newQrCodeError, newPeerError]) => {
    if(newQrCodeError) snackbar.open(newQrCodeError as WarningCode)
    if(newPeerError) snackbar.open(newPeerError as WarningCode)
  })
</script>