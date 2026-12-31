<template>
  <div class="view regular">
    <!-- Emergency Data View -->

    <form-dialog
        :isOpen="isFormOpen"
        :popupRef="formPopup.popupRef"
        :template="formTemplate"
        :inputValue="formValues"

        @submitForm="emergency.handleSubmit($event)"
    />

    <app-header :title="utils.getPageTitle(SYS_PAGE['EMERGENCY_DATA'])"/>

    <main class="main regular gap-2">
      <!-- Category -->
      <section
          v-for="category in dynamicCategories"
          :key="category.id"
          class="main-section regular gap-05"
      >
        <!-- Category Title -->
        <div class="section-title-container flex">
          <div class="flex-grow-1">
            <h2 class="section-title">{{ getCategoryTitle(category) }}</h2>
            <p
                v-if="getCategoryTitle(category)"
                class="section-description text-muted"
            >
              {{ getCategorySubtitle(category) }}
            </p>
          </div>
          <edit-link
              v-if="category.edit"
              :href="category.href as string"
          />
        </div>

        <!-- Category Item List -->
        <grouped-container>
          <component
              v-for="btn in category.buttons"
              :key="btn.id"

              :is="emergency.getButtonComponent(category)"
              v-bind="getButtonProps(category, btn)"

              class="width-full"

              @click="emergency.handleButtonAction(category, btn, $event)"
          />
        </grouped-container>
      </section>
    </main>
  </div>
</template>

<style scoped></style>

<script setup lang="ts">
  import { computed, onMounted } from "vue"

  import { icons } from "../assets/icons/icons"
  import { iconLine } from "../assets/icons/iconLine"

  import { useUtils } from "../composables/useUtils"
  import { useForm } from "../composables/components/useForm"
  import { useFormPopup } from "../composables/components/useFormPopup"
  import { useEmergencyData } from "../composables/components/views/useEmergencyData"

  import type { FormPopupTemplate } from "../interfaces/components/IForm"
  import type { ButtonConfig, CategoryConfig } from "../interfaces/components/IEmergencyData"

  import type { FormValues } from "../types/components/forms"

  import { SYS_PAGE } from "../constants/sysPages"
  import { BUTTON_TAG } from "../constants/components/tags"
  import { BUTTON_ACTION, EMERGENCY_CATEGORY_COMPONENT } from "../constants/components/views/emergencyData"

  import AppHeader from "../components/layout/AppHeader.vue"
  import FormDialog from "../components/layout/popup/FormDialog.vue"
  import GroupedContainer from "../components/lists/GroupedContainer.vue"
  import EditLink from "../components/elements/others/EditLink.vue"

  // COMPOSABLES
  const utils = useUtils()
  const form = useForm()
  const formPopup = useFormPopup()
  const emergency = useEmergencyData()

  // COMPUTED PROPERTIES
  const isFormOpen = computed<boolean>(() => formPopup.isOpen.value)
  const formTemplate = computed(() => formPopup.template.value as FormPopupTemplate)
  const formValues = computed(() => formPopup.values.value as FormValues)
  const dynamicCategories = computed(() => emergency.dynamicCategories.value)

  // FUNCTIONS
  // Returns the current button properties
  const getButtonProps = (category: CategoryConfig, button: ButtonConfig): Record<string, unknown> => {
    return {
      ...getButtonPropsAction(category),
      ...getButtonPropsComponent(category, button)
    }
  }

  // Returns the current button component properties
  const getButtonPropsComponent = (category: CategoryConfig, button: ButtonConfig): Record<string, unknown> => {
    if(category.component === EMERGENCY_CATEGORY_COMPONENT.COLORFUL) {
      const title = category.action === BUTTON_ACTION.POPUP
          ? form.getInputLabel(button.id, button as any)
          : getButtonTitle(category, button)

      return {
        leftIcon: button.icon ?? button.iconFill ?? null,
        color: button.color,
        title: title,
        description: getButtonSubtitle(category, button)[0],
        to: button.href || "#"
      }
    }

    // Fallback (ITEM_CARD)
    return {
      title: getButtonTitle(category, button),
      description: getButtonSubtitle(category, button)
    }
  }

  // Returns the current button action type
  const getButtonPropsAction = (category: CategoryConfig): Record<string, unknown> => {
    if(category.action === BUTTON_ACTION.POPUP) {
      return {
        rightIcon: iconLine["pencil"],
        tag: BUTTON_TAG.BUTTON,
        ref: formPopup.triggerRef
      }
    }

    if(category.action === BUTTON_ACTION.EXTERNAL_LINK) {
      return {
        rightIcon: icons["external-link"],
        target: "_blank"
      }
    }

    if(category.action === BUTTON_ACTION.INTERNAL_LINK) {
      return {
        rightIcon: icons["chevron-right"],
        tag: BUTTON_TAG.ROUTER
      }
    }

    // category.action === "none" or nothing
    return {
      tag: BUTTON_TAG.BUTTON
    }
  }

  // Returns the translated button title
  const getButtonTitle = (category: CategoryConfig, button: ButtonConfig): string => {
    return button.title
        ? button.title
        : utils.getTranslate(`views.emergencyData.categories.${category.id}.buttons.${button.id}.title`)
  }

  // Returns the translated button subtitle
  const getButtonSubtitle = (category: CategoryConfig, button: ButtonConfig): string[] => {
    // 1. Gets from database
    if(button.subtitle) return button.subtitle

    // 2. Gets from translate or Fallback
    const key = `views.emergencyData.categories.${category.id}.buttons.${button.id}.subtitle`
    return [utils.getTranslate(key)]
  }

  // Returns the category translated title
  const getCategoryTitle = (category: CategoryConfig): string => {
    const key = `views.emergencyData.categories.${category.id}.title`
    return utils.getTranslate(key)
  }

  // Returns the category translated subtitle
  const getCategorySubtitle = (category: CategoryConfig): string => {
    const key = `views.emergencyData.categories.${category.id}.subtitle`
    return utils.getTranslate(key)
  }


  onMounted(() => {
    emergency.loadData()
  })
</script>