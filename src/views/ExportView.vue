<template>
  <div class="view regular">
    <!-- Export Data Options View -->

    <app-header :title="utils.getPageTitle(SYS_PAGE['EXPORT'])" />

    <main class="main regular">
      <!-- 1. Export Via QR Code -->
      <section
          v-if="currentBackupType === SYS_PAGE.EXPORT_QR_CODE"
          class="main-section center text-center align-center gap-1"
      >
        <!-- QR Code Scanner -->
        <icon-with-background
            :icon="pages[SYS_PAGE.EXPORT_QR_CODE].iconLine"
            :color="pages[SYS_PAGE.EXPORT_QR_CODE].color"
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
            <action-button
                :tag="BUTTON_TAG.BUTTON"
                :variant="ACTION_BUTTON_VARIANT.BRAND"
                :padding="BUTTON_PADDING.LARGE"
                :leftIcon="icons['qr-code-fill']"
                :title="backup.getActionLabel('export', SYS_PAGE.EXPORT_QR_CODE, 'generate')"
                @click="handleStartP2PSession"
            />
          </div>

          <div>
            <!-- Status: Waiting Conection -->
            <div v-if="peerStatus === PEER_STATUS.WAITING" class="qr-wrapper flex flex-column gap-1 align-center">
              <div v-if="isQRCodeGenerating" class="loading">{{
                  backup.getActionLabel('export', SYS_PAGE.EXPORT_QR_CODE, 'generating')
                }}...</div>

              <template v-else-if="qrCodeURL">
                <!-- Copy QR Code URL Container -->
                <div class="qr-code-link-container flex overflow-auto">
                  <icon-button
                      :icon="icons['copy-fill']"
                      size="30px"
                      :borderRadius="BORDER_RADIUS.NONE"
                      @click="utils.copyClipboard(qrCodeImportURL)"
                  />

                  <p class="qr-code-link"> {{ qrCodeImportURL }}</p>
                </div>

                <img :src="qrCodeURL" alt="QR Code" class="qr-code-image">
              </template>

              <app-badge
                  :text="backup.getActionLabel('export', SYS_PAGE.EXPORT_QR_CODE, 'awaiting')"
                  :color="BUTTON_COLOR.YELLOW"
                  :spacing="BUTTON_PADDING.SMALL"
              />

              <action-button
                  :tag="BUTTON_TAG.BUTTON"
                  :padding="BUTTON_PADDING.LARGE"
                  :variant="ACTION_BUTTON_VARIANT.SUBTLE"
                  :leftIcon="icons['shut-down-line']"
                  :title="backup.getActionLabel('export', SYS_PAGE.EXPORT_QR_CODE, 'cancel')"
                  @click="handleCancelP2P"
              />
            </div>

            <!-- Status: Transferring -->
            <div v-if="peerStatus === PEER_STATUS.TRANSFERRING" class="status-wrapper">
              <app-spinner />
              <app-badge
                  :text="backup.getActionLabel('export', SYS_PAGE.EXPORT_QR_CODE, 'connectionEstablished')"
                  :color="BUTTON_COLOR.BLUE"
                  :spacing="BUTTON_PADDING.SMALL"
              />
            </div>

            <!-- Status: Done -->
            <app-info-card
              v-if="peerStatus === PEER_STATUS.DONE"
              title-code="qrCodeDone"
            />

            <!-- P2P Errors -->
            <app-badge
                v-if="qrCodeError"
                :color="BUTTON_COLOR.RED"
                :text="snackbar.getWarningTitle(qrCodeError as WarningCode)"
            />

            <app-badge
                v-if="peerError"
                :color="BUTTON_COLOR.RED"
                :text="snackbar.getWarningTitle(peerError as WarningCode)"
            />
          </div>
        </div>
      </section>

      <!-- 2. Export Via Backup File (JSON) -->
      <section
        v-else-if="currentBackupType === SYS_PAGE.EXPORT_JSON"
        class="main-section center text-center align-center gap-1"
      >
        <!-- Backup File Export Explanation -->
        <div class="section-title-container flex flex-column gap-05 align-center">
          <icon-with-background
              :icon="pages[SYS_PAGE.EXPORT_JSON].iconLine"
              :color="pages[SYS_PAGE.EXPORT_JSON].color"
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
          <action-button
              :tag="BUTTON_TAG.BUTTON"
              :padding="BUTTON_PADDING.LARGE"
              :title="isDexieExporting
                ? backup.getActionLabel('export', SYS_PAGE.EXPORT_JSON, 'exporting')
                : backup.getActionLabel('export', SYS_PAGE.EXPORT_JSON, 'download')"
              :leftIcon="isDexieExporting
                ? ''
                : icons['save-fill']"
              :aria-disabled="isDexieExporting"
              @click="handleDownloadJSON"
          />

          <!-- Errors -->
          <app-badge
              v-if="dexieError"
              :color="BUTTON_COLOR.RED"
              :text="snackbar.getWarningTitle(dexieError as WarningCode)"
          />
        </div>
      </section>
    </main>

    <app-footer :page="SYS_PAGE.EXPORT" />
  </div>
</template>

<style scoped>
  .status-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5em;
  }

  .qr-code-link-container {
    max-width: 500px;

    width: calc(100dvw - 1em);
    border-radius: var(--radius-sm);

    box-shadow: var(--shadow-surrouding);
  }

  .qr-code-link {
    display: block;
    white-space: nowrap;
    overflow-x: auto;
    overflow-y: hidden;
    word-break: normal;

    -webkit-overflow-scrolling: touch;
    scrollbar-width: thin;

    padding: var(--spacing-sm);
    background: var(--color-bg-subtle);
  }

  .qr-code-image {
    border-radius: var(--radius-md);
  }
</style>

<script setup lang="ts">
  import { computed, ref, watch } from "vue"
  import { icons } from "../assets/icons/icons"
  import { pages } from "../locales/projectConfig"

  import { useDexieBackup } from "../composables/useDexieBackup"
  import { useRoute } from "vue-router"
  import { useSnackbar } from "../composables/components/useSnackbar"
  import { useQRCode } from "../composables/useQRCode"
  import { usePeerSync } from "../composables/usePeerSync"
  import { useUtils } from "../composables/useUtils"
  import { useBackup } from "../composables/components/useBackup"

  import { SYS_PAGE } from "../constants/sysPages"
  import { BUTTON_COLOR, BUTTON_PADDING } from "../constants/components/buttons"
  import { ACTION_BUTTON_VARIANT } from "../constants/components/buttons"
  import { PEER_STATUS } from "../constants/peerSyncs"
  import { QR_CODE_LINK_START } from "../constants/qrCodes"
  import { BORDER_RADIUS } from "../constants/sysStylish"
  import { BUTTON_TAG } from "../constants/components/tags"

  import type { QRCodeError, QRCodeURL } from "../types/qrCodes"
  import type { PeerStatus, PeerSyncError } from "../types/peerSyncs"
  import type { DexieError } from "../types/dexie"
  import type { WarningCode } from "../types/components/layout"

  import AppHeader from "../components/layout/AppHeader.vue"
  import AppFooter from "../components/layout/AppFooter.vue"
  import ActionButton from "../components/buttons/ActionButton.vue"
  import AppBadge from "../components/elements/AppBadge.vue"
  import IconWithBackground from "../components/icons/IconWithBackground.vue"
  import AppSpinner from "../components/elements/AppSpinner.vue"
  import IconButton from "../components/buttons/IconButton.vue"
  import AppInfoCard from "../components/card/AppInfoCard.vue"

  // COMPOSABLES
  const utils = useUtils()
  const snackbar = useSnackbar()
  const qrCode = useQRCode()
  const p2p = usePeerSync()
  const route = useRoute()
  const dexieBackup = useDexieBackup()
  const backup = useBackup()

  // STATES
  const qrCodeImportURL = ref<string>("")

  // COMPUTED
  const isQRCodeGenerating = computed<boolean>(() => qrCode.isGenerating.value)
  const qrCodeError = computed<QRCodeError>(() => qrCode.error.value)
  const qrCodeURL = computed<QRCodeURL>(() => qrCode.URL.value)

  const peerStatus = computed<PeerStatus>(() => p2p.peerStatus.value)
  const peerError = computed<PeerSyncError>(() => p2p.peerError.value)

  const isDexieExporting = computed<boolean>(() => dexieBackup.isExporting.value)
  const dexieError = computed<DexieError>(() => dexieBackup.error.value)

  const currentBackupType = computed<string | null>(() => {
    return backup.getCurrentBackupType(route.params.type)
  })

  // FUNCTIONS

  // Starts P2P session and generate QR Code
  const handleStartP2PSession = async (): Promise<void> => {
    try {
      qrCode.clear()
      const id = await p2p.startHostSession()

      qrCodeImportURL.value = `${window.location.origin}${QR_CODE_LINK_START}?peerId=${id}`

      await qrCode.generate(qrCodeImportURL.value)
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