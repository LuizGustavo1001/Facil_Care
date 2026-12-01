<template>
  <div class="view regular">
    <!-- System Registries View -->
    <AppHeader
        :title="utils.getPageTitle(PAGES['REGISTRIES'])"
        :leftIcon="pages[PAGES.REGISTRIES].iconLine"
        :hasNotifications="false"
        :type="HEADER_TYPES['NO_BUTTON']"
    />

    <main class="main regular gap-2">
      <!-- Categories List -->
      <section class="main-section regular gap-15">
        <div
          v-for="category in registriesView"
          :key="category.id"
          class="flex flex-column gap-05"
        >
          <!-- Category -->
          <p class="category-title text-uppercase"> {{ getCategoryTitle(category.id) }} </p>

          <GroupedContainer>
            <ActionButtonColorful
                v-for="button in category.buttons"
                :key="button.id"

                :tag="BUTTON_TAGS.ROUTER"
                :to="button.href"
                :title="getButtonTitle(button.id)"
                :leftIcon="button.iconFill"
                :rightIcon="icons['chevron-right']"
                :color="button?.color ?? null"
            />
          </GroupedContainer>
        </div>
      </section>
    </main>

    <AppNavBar :activeItem="mainNavigationBar.find(page => page.id === PAGES.REGISTRIES)?.id" />
  </div>
</template>

<style scoped></style>

<script setup lang="ts">
  import { PAGES } from "../constants/sysPages"
  import { BUTTON_TAGS } from "../constants/components/buttons"
  import { HEADER_TYPES } from "../constants/components/appHeader"

  import { icons } from "../assets/icons/icons"
  import { mainNavigationBar, pages, registriesView } from "../locales/projectConfig"

  import { useUtils } from "../composables/useUtils"

  import AppNavBar from "../components/layout/AppNavBar.vue"
  import AppHeader from "../components/layout/AppHeader.vue"
  import ActionButtonColorful from "../components/buttons/ActionButtonColorful.vue"
  import GroupedContainer from "../components/features/GroupedContainer.vue"

  // COMPOSABLES
  const utils = useUtils()

  // FUNCTIONS
  const getButtonTitle = (buttonId: string): string => {
    const key = `pageTitle.${buttonId}`
    return utils.getTranslate(key)
  }

  const getCategoryTitle = (categoryId: string): string => {
    const key = `views.${PAGES.REGISTRIES}.${categoryId}.title`
    return utils.getTranslate(key)
  }
</script>