<template>
  <div class="view regular">

    <!-- Customize Quick Access Shortcuts -->

    <app-header
        :title="utils.getPageTitle(SYS_PAGE['QUICK_ACCESS'])"
    />

    <main class="main regular gap-2" v-if="!isLoading">
      <div class="section-title-container">
        <grouped-descriptions
          :description="tm(`views.${SYS_PAGE.QUICK_ACCESS}.descriptions`)"
          :description-font-size="BUTTON_FONT_SIZE.LARGE"
        />
      </div>

      <!-- Current Selected Items -->
      <section class="main-section regular selected-items">
        <p class="category-title">{{ getSectionTitle("selected") }}</p>

        <transition name="quick-access-list-transition" mode="out-in" appear>
          <grid-list v-if="translatedSelectedItems.length > 0">
            <div
                v-for="item in translatedSelectedItems"
                :key="item.id"

                class="relative"
            >
              <quick-access-button
                  :icon="item.iconFill"
                  :color-theme="item.color"

                  :title="item.title"

                  class="width-full"
                  style="cursor: default"
              />

              <delete-icon-button
                  class="absolute"
                  :icon="icons['minus']"
                  icon-size="17px"

                  :border-radius="BORDER_RADIUS.FULL"

                  @click="handleRemove(item.data)"
              />
            </div>
          </grid-list>
        </transition>
      </section>

      <!-- Items Available to be Selected -->
      <section class="main-section regular available-items">
        <p class="category-title">{{ getSectionTitle("available") }}</p>

        <transition name="quick-access-list-transition" mode="out-in" appear>
          <grid-list v-if="translatedAvailableItems.length > 0">
            <quick-access-button
                v-for="item in translatedAvailableItems"
                :key="item.id"

                :icon="item.iconFill"
                :color-theme="item.color"

                :title="item.title"

                @toggle-item="handleCreate(item.data)"
            />
          </grid-list>
        </transition>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
  import { computed, onMounted, ref } from "vue"

  import { icons } from "../assets/icons/icons"

  import { useQuickAccess } from "../composables/components/views/useQuickAccess"
  import { useUtils } from "../composables/useUtils"
  import { useI18n } from "vue-i18n"

  import { SYS_PAGE } from "../constants/sysPages"
  import { BUTTON_FONT_SIZE } from "../constants/components/buttons"
  import { BORDER_RADIUS } from "../constants/sysStylish"

  import type { QuickAccessItem } from "../types/components/quickAccess"

  import GridList from "../components/lists/GridList.vue"
  import QuickAccessButton from "../components/buttons/variants/QuickAccessButton.vue"
  import AppHeader from "../components/layout/AppHeader.vue"
  import DeleteIconButton from "../components/buttons/variants/DeleteIconButton.vue"
  import GroupedDescriptions from "../components/elements/others/GroupedDescriptions.vue"

  // COMPOSABLES
  const utils = useUtils()
  const quickAccess = useQuickAccess()
  const { tm } = useI18n()

  // STATES
  const selectedItems = ref<QuickAccessItem[]>([])
  const availableItems = ref<QuickAccessItem[]>([])
  const isLoading = ref<boolean>(false)

  // COMPUTED
  const translatedSelectedItems = computed(() =>
      selectedItems.value.map(item => ({
        data: item,
        ...quickAccess.getItemTranslated(item),
      }))
  )

  const translatedAvailableItems = computed(() => {
    return availableItems.value.map(item => ({
      data: item,
      ...quickAccess.getItemTranslated(item)
    }))
  })

  // FUNCTIONS
  const loadItems = async () => {
    isLoading.value = true

    try {
      const result = await quickAccess.loadItems()

      selectedItems.value = result.selected as QuickAccessItem[]
      availableItems.value = result.available
    } finally {
      isLoading.value = false
    }
  }

  const handleCreate = async (item: QuickAccessItem) => {
    await quickAccess.addItem(item)
    await loadItems()
  }

  const handleRemove = async(item: QuickAccessItem) => {
    await quickAccess.removeItem(item)
    await loadItems()
  }

  const getSectionTitle = (section: string) => {
    return utils.getTranslate(`views.${SYS_PAGE.QUICK_ACCESS}.${section}.title`)
  }

  // OTHERS
  onMounted(loadItems)
</script>

<style scoped>
  .main-section {
    gap: 0.5em;
  }

  .delete-icon {
    top: -0.3em;
    right: -0.3em;

    border: 4px solid var(--color-bg-primary);
  }

  .quick-access-list-transition-enter-active,
  .quick-access-list-transition-leave-active {
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .quick-access-list-transition-enter-from,
  .quick-access-list-transition-leave-to {
    opacity: 0;
    transform: translateY(8px);
  }
</style>