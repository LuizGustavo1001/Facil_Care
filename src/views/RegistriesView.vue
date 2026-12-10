<template>
  <div class="view regular">
    <!-- System Registries View -->
    <app-header
        :title="utils.getPageTitle(SYS_PAGE['REGISTRIES'])"
        :leftIcon="pages[SYS_PAGE.REGISTRIES].iconLine"
        :hasNotifications="false"
        :type="HEADER_TYPE['NO_BUTTON']"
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

          <grouped-container>
            <action-button-colorful
                v-for="button in category.buttons"
                :key="button.id"

                :tag="BUTTON_TAG.ROUTER"
                :to="button.href"
                :title="getButtonTitle(button.id)"
                :leftIcon="button.iconFill"
                :rightIcon="icons['chevron-right']"
                :color="button?.color ?? null"
            />
          </grouped-container>
        </div>
      </section>
    </main>

    <app-nav-bar :activeItem="mainNavigationBar.find(page => page.id === SYS_PAGE.REGISTRIES)?.id" />
  </div>
</template>

<script setup lang="ts">
  import { icons } from "../assets/icons/icons"
  import { mainNavigationBar, pages, registriesView } from "../locales/projectConfig"

  import { BUTTON_TAG } from "../constants/components/tags"
  import { SYS_PAGE } from "../constants/sysPages"
  import { HEADER_TYPE } from "../constants/components/layouts"

  import { useUtils } from "../composables/useUtils"

  import AppNavBar from "../components/layout/AppNavBar.vue"
  import AppHeader from "../components/layout/AppHeader.vue"
  import ActionButtonColorful from "../components/buttons/ActionButtonColorful.vue"
  import GroupedContainer from "../components/lists/GroupedContainer.vue"

  // COMPOSABLES
  const utils = useUtils()

  // FUNCTIONS
  const getButtonTitle = (buttonId: string): string => {
    const key = `pageTitle.${buttonId}`
    return utils.getTranslate(key)
  }

  const getCategoryTitle = (categoryId: string): string => {
    const key = `views.${SYS_PAGE.REGISTRIES}.${categoryId}.title`
    return utils.getTranslate(key)
  }
</script>

<style scoped></style>
