<template>
  <div class="view regular">
    <!-- System Preferences View -->
    <app-header :title="utils.getPageTitle(SYS_PAGE['PREFERENCES'])" />

    <main class="main regular gap-2">
      <!-- Categories List -->
      <section
          v-for="category in preferencesView.categories"
          :key="category.id"
          class="main-section regular gap-1"
      >
        <!-- Category -->
        <div class="section-title-container">
          <h2 class="section-title text-muted">{{ preferences.getCategoryTitle(category.id) }}</h2>
        </div>

        <ul class="flex flex-column gap-1">
          <!-- Category Item -->
          <li
              v-for="item in category.items"
              :key="item.id"
          >
            <component
                :is="preferences.getInputComponent(item as any)"
                :model-value="preferences.getPreferenceValue(item.id)"

                v-bind="getInputProps(category.id, item as any)"

                @update:model-value="preferences.updatePreference(item.id, $event)"
            />
          </li>
        </ul>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
  import { preferencesView } from "../locales/projectConfig"

  import { useUtils } from "../composables/useUtils"
  import { usePreferences } from "../composables/usePreferences"

  import type { PreferenceItem } from "../interfaces/components/IPreferences"

  import { SYS_PAGE } from "../constants/sysPages"
  import { SYS_PREFERENCE_COMPONENT } from "../constants/sysPreferences"

  import AppHeader from "../components/layout/AppHeader.vue"

  // COMPOSABLES
  const utils = useUtils()
  const preferences = usePreferences()

  // FUNCTIONS
  const getInputProps = (categoryId: string, item: PreferenceItem) => {
    const genericProps = {
      label: preferences.getItemTitle(categoryId, item.id),
      name: item.name
    }

    switch (item.component) {
      case SYS_PREFERENCE_COMPONENT.COLOR_SCHEME:
        return genericProps

      case SYS_PREFERENCE_COMPONENT.TOGGLE:
        return {
          ...genericProps,
          options: item.options?.map(option => ({
            id: option,
            label: utils.getOptionTranslate(item.id, option as any)
          })) ?? []
        }

      default:
        return {
          ...genericProps,
          options: item.options?.map(option => ({
            value: option,
            label: utils.getOptionTranslate(item.id, option as any)
          })) ?? []
        }
    }
  }
</script>

<style scoped></style>
