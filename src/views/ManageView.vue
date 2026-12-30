<template>
  <div class="view regular">
    <!-- Manage View -->
    <!--
      Here you can manage patient's:
        - Doctors
        - Caregivers
        - Medicines
        - Allergies
        - Health Plans
        - Emergency Contacts
    -->
    <template v-if="pageExists">
      <form-dialog
          :isOpen="isFormOpen"
          :popupRef="formPopup.popupRef"
          :template="formTemplate"
          :inputValue="formValues"

          @submitForm="handleSubmit"
      />

      <app-header :title="utils.getPageTitle(currentCategory as string)" />

      <main class="main regular gap-2">
        <!-- Registries List -->
        <section v-if="formattedData.length > 0" class="main-section regular gap-1">
          <div class="section-title-container">
            <h2 class="section-title text-muted">{{ getCategoryTitle(currentCategory as string) }}</h2>
          </div>

          <grouped-container>
            <monitoring-button
              v-for="item in formattedData"
              :key="item.id"

              :title="item.title"
              :description="[item.description as string]"

              @open-dialog="handleButtonAction(item, $event)"
              @delete="handleDelete(item)"
            />
          </grouped-container>
        </section>

        <fallback-card
          v-else
          class="main-section center"
        />
      </main>
    </template>

    <template v-else>
      <app-fallback />
    </template>
  </div>
</template>

<script setup lang="ts">
  import { computed, watch } from "vue"

  import { formTemplates } from "../locales/projectConfig"

  import { MANAGE_PAGE } from "../constants/sysPages"
  import { FORM_TYPE } from "../constants/components/forms"

  import type { FormValues, FormContext } from "../types/components/forms"
  import type { ManagePageType } from "../types/sysPages"
  import type { WarningCode } from "../types/components/layout"

  import { useRoute } from "vue-router"
  import { useUtils } from "../composables/useUtils"
  import { useI18n } from "vue-i18n"
  import { useSnackbar } from "../composables/components/useSnackbar"
  import { useForm } from "../composables/components/useForm"
  import { useConfirmPopup } from "../composables/components/useConfirmPopup"
  import { useFormPopup } from "../composables/components/useFormPopup"
  import { useManagePage } from "../composables/components/views/useManagePage"
  import type { ManagePageFormattedItem } from "../composables/components/views/useManagePage"

  import type { FormPopupTemplate } from "../interfaces/components/IForm"

  import AppHeader from "../components/layout/AppHeader.vue"
  import AppFallback from "./AppFallback.vue"
  import FormDialog from "../components/layout/popup/FormDialog.vue"
  import GroupedContainer from "../components/lists/GroupedContainer.vue"
  import MonitoringButton from "../components/buttons/variants/MonitoringButton.vue"
  import FallbackCard from "../components/card/FallbackCard.vue"

  // COMPOSABLES
  const { t } = useI18n()
  const route = useRoute()
  const form = useForm()
  const utils = useUtils()
  const snackbar = useSnackbar()
  const confirmPopup = useConfirmPopup()
  const formPopup = useFormPopup()

  // COMPUTED PROPERTIES
  const isFormOpen = computed<boolean>(() => formPopup.isOpen.value)
  const formTemplate = computed(() => formPopup.template.value as FormPopupTemplate)
  const formValues = computed(() => formPopup.values.value as FormValues)
  const formattedData = computed(() => managePage.formattedData.value)

  const currentCategory = computed<string | null>(() => {
    const category = route.params.category

    if (typeof category !== "string") return null

    return category !== "string" ? category : null
  })

  // DYNAMIC COMPOSABLES
  const managePage = useManagePage(currentCategory)

  // Verify if selected manage page exists
  const pageExists = computed<boolean>(() => {
    const rawId = currentCategory.value

    if(!rawId) return false

    return MANAGE_PAGE.includes(rawId as ManagePageType)
  })

  // FUNCTIONS

  // Returns the translated current category title
  const getCategoryTitle = (currentCategory: string): string => {
    const key = `views.${currentCategory}.categories.registers.title`
    return utils.getTranslate(key)
  }

  // Opens the confirmation popup to delete an item
  const handleDelete = (item: ManagePageFormattedItem): void => {
    const title = t(`confirmPopupTemplates.deleteConfirm.title`, { item: item.title }) + "?"
    confirmPopup.open(title, null, () => handleDeleteConfirmed(item))
  }

  // Executes the database query to delete an item
  const handleDeleteConfirmed = async (item: ManagePageFormattedItem): Promise<void> => {
    const config = managePage.getCategoryConfig(currentCategory.value)

    if(!config || item.id === undefined) return

    const result = await config.controller.delete(item.id)

    if(!result) return

    if(!result.success) {
      snackbar.open((result.code || "DBError") as WarningCode)
      return
    }

    const newData = await config.controller.getAll()

    if(!newData?.success) {
      snackbar.open((newData?.code || "DBError") as WarningCode)
      return
    }

    if(result.success) {
      config.setData(newData.data as never)
      snackbar.open((result.code || "DBError") as WarningCode)
    }
  }

  // Executes the database update query for the selected item
  const handleSubmit = async (formData: Record<string, unknown>) => {
    const context = formPopup.context.value as FormContext | null

    if(!context || !context.itemId) return

    const config = managePage.getCategoryConfig(currentCategory.value)

    if(!config) return

    const itemId = context.itemId as number
    const cleanData = JSON.parse(JSON.stringify(formData))

    const result = await config.controller.update(itemId, cleanData)

    if(!result) return

    if(!result.success) {
      snackbar.open((result.code || "DBError") as WarningCode)
      return
    }

    const newData = await config.controller.getAll()

    if(!newData?.success) {
      snackbar.open((newData?.code || "DBError") as WarningCode)
      return
    }

    if(result.success) {
      config.setData(newData.data as never)
      snackbar.open((result.code || "DBError") as WarningCode)
    }

    formPopup.close()
  }

  /**
   * - Triggers the current event target (Prevents the popup from closing unexpectedly)
   * - Defines the database data source
   * - Defines the template data (`popupTemplate`) to be displayed in the popup
   * - Defines the popup context (`sectionId` and `fieldId`) needed to access the corret database table and attribute. Example: `categoryId` = "patient" and `fieldId` = "birthDate"
   **/
  const handleButtonAction = async (button: ManagePageFormattedItem, event: Event) => {
    formPopup.triggerRef.value = event.currentTarget as HTMLElement

    const popupTemplate = formTemplates.find(item => item.id === currentCategory.value) ?? null

    if(!popupTemplate) {
      snackbar.open("ItemNotFound" as WarningCode)
      return
    }

    const config = managePage.getCategoryConfig(currentCategory.value)

    if(!config || button.id === undefined) return

    let result = await config.controller.getById(button.id)

    if(!result?.success || !result.data) {
      snackbar.open((result?.code || "DBError") as WarningCode)
      return
    }

    const currentItem = result.data

    const currentInputValues = form.getInputValue(
        currentItem as any,
        popupTemplate as FormPopupTemplate,
        "_id"
    )

    const context = {
      sectionId: currentCategory.value,
      itemId: currentItem._id,
      fieldId: button.id,
      idKey: "_id"
    }

    formPopup.open(
        popupTemplate,
        currentInputValues as FormValues,
        context,
        FORM_TYPE.EDIT
    )
  }

  // Dynamic category data loading
  watch(currentCategory, async (category) => {
    if (!category || !pageExists.value) return

    await managePage.loadCategoryData(category)
  },
      { immediate: true }
  )
</script>

<style scoped></style>