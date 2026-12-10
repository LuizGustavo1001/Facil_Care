<template>
  <div class="view regular">
    <!-- Import Data Options View -->

    <app-header :title="utils.getPageTitle(currentBackupType as string)" />

    <main class="main regular">
      <template v-if="!dataGotImported">

        <!-- 1. IMPORT VIA P2P -->
        <section v-if="route.query.peerId" class="main-section center card">
          <template v-if="!PEER_STATUS.ERROR && !PEER_STATUS.DONE">
            <h2>
              {{ utils.getTranslate(`views.import.categories.${SYS_PAGE.IMPORT_P2P}.title`) }}...
            </h2>

            <!-- Status: Connecting -->
            <div v-if="peerStatus === PEER_STATUS.CONNECTING" class="status-box">
              <app-spinner />
              <app-badge
                  :text="`${backup.getActionLabel(SYS_PAGE.IMPORT, SYS_PAGE.IMPORT_P2P, 'finding')}...`"
                  :color="BUTTON_COLOR.BLUE"
              />
            </div>

            <!-- Status: Tranferring -->
            <div v-if="peerStatus === PEER_STATUS.TRANSFERRING" class="status-box">
              <app-spinner />
              <app-badge
                  :text="`${backup.getActionLabel(SYS_PAGE.IMPORT, SYS_PAGE.IMPORT_P2P, 'receiving')}...`"
                  :color="BUTTON_COLOR.BLUE"
              />
            </div>
          </template>

          <!-- Status: Done -->
          <app-info-card
              v-if="peerStatus === PEER_STATUS.DONE"
              title-code="p2pDone"
          />

          <!-- P2P Errors -->
          <app-info-card
              v-if="peerStatus === PEER_STATUS.DONE"
              :title-code="snackbar.getWarningTitle(peerError as WarningCode)"
              type="error"
          />
        </section>

        <!-- 2. IMPORT SCANNING THE QR CODE -->
        <section
            v-if="currentBackupType === SYS_PAGE.IMPORT_QR_CODE"
            class="main-section center text-center align-center gap-1"
        >
          <!-- QR Code Scanner -->
          <icon-with-background
              :icon="pages[SYS_PAGE.IMPORT_QR_CODE].iconLine"
              :color="pages[SYS_PAGE.IMPORT].color"
              size="50px"
          />

          <div class="section-title-container flex flex-column gap-05">
            <h1>{{ backup.getCategoryTitle("import", SYS_PAGE.IMPORT_QR_CODE) }}</h1>
            <p
                v-for="(text, index) of backup.getSubTypeDescription('import', currentBackupType).regulars"
                :key="index"
                class="section-description text-muted"
            >
              {{ text }}.
            </p>

            <p
                v-for="(text, index) of backup.getSubTypeDescription('import', currentBackupType).destructives"
                :key="index"
                class="section-description text-destructive"
            >
              {{ text }}.
            </p>
          </div>

          <action-button
              v-if="!isQrScannerOpen"
              :tag="BUTTON_TAG.BUTTON"
              :padding="BUTTON_PADDING.LARGE"
              :title="backup.getActionLabel(SYS_PAGE.IMPORT, SYS_PAGE.IMPORT_QR_CODE, 'readQRCode')"
              :leftIcon="icons['qr-code-fill']"
              @click="openQRScanner"
          />

          <!-- Awaiting the QR Code to be scanned -->
          <app-badge
              v-if="isTryingToScan"
              :color="BUTTON_COLOR.YELLOW"
              :text="backup.getActionLabel(SYS_PAGE.IMPORT, SYS_PAGE.IMPORT_QR_CODE, 'scanning')"
          />

          <!-- Scanning Errors -->
          <app-badge
              v-if="isTryingToScan && qrScannerError"
              :color="BUTTON_COLOR.RED"
              :text="backup.getActionLabel(SYS_PAGE.IMPORT, SYS_PAGE.IMPORT_QR_CODE, qrScannerError)"
          />

          <div v-if="isQrScannerOpen" class="qr-scanner relative overflow-hidden width-full">
            <video
                ref="qrVideo"
                autoplay
                muted
                playsinline
            />
          </div>

          <!-- Cancel Scanning Button -->
          <action-button
              v-if="isQrScannerOpen"
              :tag="BUTTON_TAG.BUTTON"
              :padding="BUTTON_PADDING.LARGE"
              :title="utils.getTranslate(`utils.cancel`)"
              :leftIcon="icons['shut-down-line']"
              @click="closeQrScanner"
          />
        </section>

        <!-- 3. IMPORT VIA LOCAL FILE (Fallback too) -->
        <section
            v-if="currentBackupType === SYS_PAGE.IMPORT_FILE"
            class="main-section center text-center align-center gap-1"
            :class="{ 'drag-active': isDragging }"
            @dragenter.prevent="handleDragEnter"
            @dragleave.prevent="handleDragLeave"
            @dragover.prevent
            @drop.prevent="handleFileDrop"
        >
          <app-badge
              v-if="isDragging"
            :text="utils.getTranslate(`utils.dropHere`)"
            :color="BUTTON_COLOR.GREEN"
          />

          <icon-with-background
              :icon="pages[SYS_PAGE.IMPORT_FILE].iconLine"
              :color="pages[SYS_PAGE.IMPORT_FILE].color"
              size="50px"
          />

          <div class="section-title-container flex flex-column gap-05">
            <h1>{{ backup.getCategoryTitle("import", SYS_PAGE.IMPORT_FILE) }}</h1>
            <p
                v-for="(text, index) of backup.getSubTypeDescription('import', currentBackupType).regulars"
                :key="index"
                class="section-description text-muted"
            >
              {{ text }}.
            </p>

            <p
                v-for="(text, index) of backup.getSubTypeDescription('import', currentBackupType).destructives"
                :key="index"
                class="section-description text-destructive"
            >
              {{ text }}.
            </p>
          </div>

          <!-- Hidden File Input -->
          <input
              ref="fileInput"
              type="file"
              accept=".json,application/json"
              style="display: none"
              @change="handleFileSelect"
          />

          <action-button
              :tag="BUTTON_TAG.BUTTON"
              :padding="BUTTON_PADDING.LARGE"
              :title="isDexieImporting
                ? backup.getActionLabel(SYS_PAGE.IMPORT, SYS_PAGE.IMPORT_FILE, 'restoring')
                : backup.getActionLabel(SYS_PAGE.IMPORT, SYS_PAGE.IMPORT_FILE, 'selectFile')
            "
              :leftIcon="isDexieImporting
                ? ''
                : icons['folder-open-fill']
            "
              :aria-disabled="isDexieImporting"
              @click="triggerFileInput"
          />

          <app-badge
              v-if="dexieError"
              :color="BUTTON_COLOR.RED"
              :text="snackbar.getWarningTitle(dexieError as WarningCode)"
          />
        </section>
      </template>


      <!-- Reset Successfully Section -->
      <app-info-card
          v-if="dataGotImported"
          title-code="successImport"
      />
    </main>

    <app-footer :page="SYS_PAGE.IMPORT" />
  </div>
</template>

<script setup lang="ts">
  import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue"
  import { icons } from "../assets/icons/icons"
  import { pages } from "../locales/projectConfig"

  import { useDexieBackup } from "../composables/useDexieBackup"
  import { useRoute } from "vue-router"
  import { useSnackbar } from "../composables/components/useSnackbar"
  import { usePeerSync } from "../composables/usePeerSync"
  import { useUtils } from "../composables/useUtils"
  import { useBackup } from "../composables/components/useBackup"

  import { SYS_PAGE } from "../constants/sysPages"
  import { BUTTON_COLOR, BUTTON_PADDING } from "../constants/components/buttons"
  import { PEER_STATUS } from "../constants/peerSyncs"
  import { BUTTON_TAG } from "../constants/components/tags"
  import { QR_CODE_LINK_START } from "../constants/qrCodes"

  import type { PeerSyncError } from "../types/peerSyncs"
  import type { DexieError } from "../types/dexie"
  import type { WarningCode } from "../types/components/layout"
  import { BrowserQRCodeReader, type IScannerControls } from "@zxing/browser"

  import AppHeader from "../components/layout/AppHeader.vue"
  import AppFooter from "../components/layout/AppFooter.vue"
  import ActionButton from "../components/buttons/ActionButton.vue"
  import AppBadge from "../components/elements/AppBadge.vue"
  import IconWithBackground from "../components/icons/IconWithBackground.vue"
  import AppSpinner from "../components/elements/AppSpinner.vue"
  import AppInfoCard from "../components/card/AppInfoCard.vue"

  // COMPOSABLES
  const utils = useUtils()
  const snackbar = useSnackbar()
  const p2p = usePeerSync()
  const route = useRoute()
  const dexieBackup = useDexieBackup()
  const backup = useBackup()

  // STATES
  const dataGotImported = ref<boolean>(false)

  const isDragging = ref<boolean>(false)
  let dragCounter = 0

  const fileInput = ref<HTMLElement | null>(null)

  const qrVideo = ref<HTMLVideoElement | null>(null)
  const isQrScannerOpen = ref<boolean>(false)
  const isTryingToScan = ref<boolean>(false)
  const qrScannerError = ref<string>("")

  const qrReader = new BrowserQRCodeReader()

  let scannerControls: IScannerControls | null = null

  // COMPUTED
  const peerStatus = computed<string>(() => p2p.peerStatus.value)
  const peerError = computed<PeerSyncError>(() => p2p.peerError.value)

  const isDexieImporting = computed<boolean>(() => dexieBackup.isImporting.value)
  const dexieError = computed<DexieError>(() => dexieBackup.error.value)

  const currentBackupType = computed<string | null>(() => {
    return backup.getCurrentBackupType(route.params.type)
  })

  // FUNCTIONS

  // Triggers manually the file input
  const triggerFileInput = () => {
    fileInput.value?.click()
  }

  // File Drag & Drop Logic
  const handleDragEnter = (event: DragEvent): void => {
    if(!event.dataTransfer?.types.includes("Files")) return

    dragCounter++
    isDragging.value = true
  }

  const handleDragLeave = (): void => {
    dragCounter = Math.max(0, dragCounter - 1)

    if(dragCounter > 0) {
      isDragging.value = false
    }
  }

  const handleFileDrop = async (event: DragEvent): Promise<void> => {
    isDragging.value = false
    dragCounter = 0

    const file = event.dataTransfer?.files[0]

    if(!file) return

    await processBackupFile(file)
  }

  /**
   * Retrieves the file from the input file data event.
   **/
  const handleFileSelect = async (event: Event): Promise<void> => {
    const target = event.target as HTMLInputElement
    const file = target.files?.[0]

    if(!file) return

    await processBackupFile(file)

    // Allows to select the same file again
    target.value = ""
  }

  /**
   * Proccess the data within the selected backup file.
   * If valid file, imports the data.
   **/
  const processBackupFile = async (file: File): Promise<void> => {
    if(isDexieImporting.value) return

    const isValid = await dexieBackup.isBrandBackup(file)

    if(!isValid) {
      snackbar.open("InvalidBackupFile" as WarningCode)
      return
    }

    const success = await dexieBackup.importFromJSON(file)

    if(success) {
      dataGotImported.value = true
      snackbar.open("JSONImportSuccess" as WarningCode)
    }
  }

  // Opens the QR Code reader
  const openQRScanner = async (): Promise<void> => {
    isQrScannerOpen.value = true
    qrScannerError.value = ""

    // Wait for the video element to render
    await nextTick()

    if(!qrVideo.value) return

    try {
      isTryingToScan.value = true
      scannerControls = await qrReader.decodeFromConstraints(
          {
            video: {
              facingMode: { ideal: "environment" }
            }
          },
          qrVideo.value,
          (result) => {
            if (!result) return

            handleQrCode(result.getText())
          }
      )
    } catch (err) {
      console.error("QR Scanner Error:", err)

      if (err instanceof Error) {
        console.error({
          name: err.name,
          message: err.message,
          secureContext: window.isSecureContext,
          mediaDevices: !!navigator.mediaDevices
        })
      }

      qrScannerError.value = "UnavailableDeviceCamera"
    }
  }

  // Handles the scanned QR Code data
  const handleQrCode = async (content: string): Promise<void> => {
    try {
      const url = new URL(content)

      // Validate the expected import route
      if(url.pathname.replace(/\/$/, "") !== QR_CODE_LINK_START) {
        throw new Error("InvalidQrCode")
      }

      const peerId = url.searchParams.get("peerId")

      if(!peerId) {
        throw new Error("PeerIdNotFound")
      }

      closeQrScanner()

      // Starts P2P connection
      await p2p.connectToHostAndImport(peerId)

      dataGotImported.value = true
    } catch(err) {
      console.error("Invalid QR Code: ", err)
      qrScannerError.value = "InvalidQrCode"
    }
  }

  // Stops the camera and closes the reader
  const closeQrScanner = (): void => {
    scannerControls?.stop()
    scannerControls = null
    isTryingToScan.value = false
    isQrScannerOpen.value = false
  }

  // MOUNTED || ONMOUNTED
  onMounted(async () => {
    // Automaticly connects to emitter peerId via URL
    const hostPeerId = route.query.peerId

    if(hostPeerId && typeof hostPeerId === "string") {
      await p2p.connectToHostAndImport(hostPeerId)

      dataGotImported.value = true
    }
  })

  // Releases camera resources when leaving the page
  onUnmounted(() => {
    closeQrScanner()
  })

  // WATCHERS
  watch([dexieBackup.error, p2p.peerError], ([newBackupError, newPeerError]) => {
    if(newBackupError) snackbar.open(newBackupError as WarningCode)
    if(newPeerError) snackbar.open(newPeerError as WarningCode)
  })
</script>

<style scoped>
  .qr-scanner {
    max-width: 400px;
    aspect-ratio: 1;

    border-radius: var(--radius-lg);

    background: var(--color-bg-subtle);
  }

  .qr-scanner video {
    width: 100%;
    height: 100%;

    object-fit: cover;
  }

  .drag-active {
    outline: 2px dashed var(--color-border-default);
    outline-offset: 8px;
    border-radius: var(--radius-lg);
  }
</style>