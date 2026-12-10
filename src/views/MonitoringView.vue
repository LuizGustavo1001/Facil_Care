<template>
  <div class="view regular">
    <!-- Monitoring View -->
    <template v-if="pageExists">
      <app-header :title="utils.getPageTitle(currentCategory as string)"/>

      <main class="main regular">
        <!-- Page Title -->
        <section class="main-section regular gap-1">
          <div class="section-title-container">
            <p class="section-description text-muted">{{ getPageSubtitle() }}:</p>
          </div>

          <!-- Monitorings List -->
          <grouped-container>
            <action-button-colorful
                v-for="item in currentTemplate.items"
                :key="item.id"

                :tag="BUTTON_TAG.ROUTER"
                :to="item.href"
                :title="getItemTitle(item.id)"
                :leftIcon="item.iconLine"
                :rightIcon="icons['chevron-right']"
                :color="item.color"
            />
          </grouped-container>
        </section>
      </main>

      <app-footer :page="String(currentCategory)" />
    </template>

    <template v-else>
      <app-fallback />
    </template>
  </div>
</template>

<script setup lang="ts">
  import { computed } from "vue"
  import { icons } from "../assets/icons/icons"
  import { monitoringViews } from "../locales/projectConfig"

  import { MONITORING_PAGE } from "../constants/sysPages"
  import { BUTTON_TAG } from "../constants/components/tags"

  import type { MonitoringPageType } from "../types/sysPages"

  import { useRoute } from "vue-router"
  import { useUtils } from "../composables/useUtils"

  import AppHeader from "../components/layout/AppHeader.vue"
  import ActionButtonColorful from "../components/buttons/ActionButtonColorful.vue"
  import AppFallback from "./AppFallback.vue"
  import AppFooter from "../components/layout/AppFooter.vue"
  import GroupedContainer from "../components/lists/GroupedContainer.vue"

  // COMPOSABLES
  const route = useRoute()
  const utils = useUtils()

  // COMPUTED PROPERTIES
  // Returns page data
  const currentCategory = computed<MonitoringPageType | null>(() => {
    const category = route.params.category

    if (typeof category !== "string") return null

    return MONITORING_PAGE.find(page => page === category) ?? null
  })

  // Current template from "projectConfig"
  const currentTemplate = computed<any>(() => {
    const id = currentCategory.value

    if (!id) return null

    return monitoringViews[id] ?? null
  })

  const pageExists = computed<boolean>(() => {
    return currentTemplate.value !== null
  })

  // FUNCTIONS
  // Returns button label
  const getItemTitle = (id: string): string => {
    const key = `views.monitoring.${currentCategory.value}.items.${id}.title`
    return utils.getTranslate(key)
  }

  const getPageSubtitle = (): string => {
    const key = `views.monitoring.${currentCategory.value}.subtitle`
    return utils.getTranslate(key)
  }
</script>

<style scoped></style>
