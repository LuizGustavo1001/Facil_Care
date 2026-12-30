<template>
  <div class="view regular">

    <!-- Register View -->

    <app-header :title="getPageTitle()"/>

    <main class="main regular gap-1">

      <!-- Form -->
      <section class="main-section regular gap-15">
        <form
            v-if="template"

            class="main-form flex flex-column gap-1"
            @submit.prevent="handleSubmit"
        >
          <!-- Form Inputs List -->
          <div class="form-inputs flex flex-column gap-1">
            <component
                v-for="input in template?.main?.inputs ?? []"
                :key="input.id || input.name"

                :is="form.getInputComponent(input.tag)"
                v-bind="form.getInputProps(input, { readOnly: false }, template?.id, null, dynamicData)"
            />
          </div>

          <!-- Form Buttons List -->
          <div class="form-bts fixed flex flex-column gap-05">
            <action-button
                v-for="btn in getButtons()"
                :key="btn.id"

                v-bind="form.getBtnProps(btn, FORM_TYPE.CREATE)"

                type="submit"
                :title-font-size="BUTTON_FONT_SIZE.LARGE"
            />
          </div>
        </form>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
  import { computed, onMounted, ref } from "vue"

  import { formTemplates } from "../locales/projectConfig"

  import { SYS_PAGE } from "../constants/sysPages"
  import { FORM_TYPE } from "../constants/components/forms"
  import { BUTTON_FONT_SIZE } from "../constants/components/buttons"

  import type { FormRecord } from "../types/components/forms"

  import { useRoute } from "vue-router"
  import { useSnackbar } from "../composables/components/useSnackbar"
  import { useForm } from "../composables/components/useForm"
  import { useUtils } from "../composables/useUtils"
  import { useNavigation } from "../composables/useNavigation"
  import { useRegisterPage } from "../composables/components/views/useRegisterPage"

  import CaregiverController from "../controllers/CaregiverController"

  import type { ICaregiver } from "../interfaces/database/ICaregiver"
  import type { FormRegularTemplate } from "../interfaces/components/IForm"

  import type { WarningCode } from "../types/components/layout"

  import AppHeader from "../components/layout/AppHeader.vue"
  import ActionButton from "../components/buttons/ActionButton.vue"

  // COMPOSABLES
  const snackbar = useSnackbar()
  const route = useRoute()
  const form = useForm()
  const utils = useUtils()
  const navigation = useNavigation()
  const register = useRegisterPage()

  // CONTROLLERS
  const caregiverController = new CaregiverController()

  // COMPUTED PROPERTIES

  // STATES
  const caregiversList = ref<ICaregiver[]>([])

  // Search for dynamic data to mount on the screen
  onMounted(async() => {
    const result = await caregiverController.getAll()
    caregiversList.value = result.data || []
  })

  // Grouping dynamic data
  const dynamicData = computed(() => ({
    caregivers: caregiversList.value
  }))

  // Page's current category within route params
  const currentCategory = computed<string | null>(() => {
    const category = route.params.category
    return typeof category === "string"
        ? category
        : null
  })

  // Returns the current form template based on the current category
  const template = computed<FormRegularTemplate | null>(() => {
    return formTemplates.find(item => item.id === currentCategory.value) ?? null
  })

  // FUNCTIONS
  const getPageTitle = (): string => {
    const registerKey = `pageTitle.${SYS_PAGE.REGISTER}`
    const currentCategoryKey = `views.register.categories.${currentCategory.value}.title`

    const registerLabel = utils.getTranslate(registerKey)
    const currentCategoryLabel = utils.getTranslate(currentCategoryKey)

    return `${registerLabel} ${currentCategoryLabel}`
  }

  // Returns the form buttons based on the selected template
  const getButtons = () => {
    return template.value?.main?.buttons ?? []
  }

  const handleSubmit = async (event: SubmitEvent) => {
    const formElement = event.currentTarget
    if(!(formElement instanceof HTMLFormElement)) return

    const category = currentCategory.value
    const currentTemplate = template.value
    if(!category || !currentTemplate || !formElement.checkValidity()) return

    let data: FormRecord = form.extractData(event, currentTemplate)

    if(data.dateTime) {
      data.dateTime = new Date(data.dateTime as string)
    }

    const controller = register.getCategoryConfig(category)

    if(!controller) return

    const result = await controller.create(data as any)

    if(result?.success) {
      formElement.reset()
      navigation.handleReturn()
    }

    if(result?.code) {
      snackbar.open(result.code as WarningCode)
    }
  }
</script>

<style scoped>
  .form-bts {
    bottom: 4em;
    left: 50%;
    transform: translateX(-50%);
  }

  .form-bts > * {
    box-shadow: var(--shadow-elevation-md);
    min-width: 300px;
    max-width: 80dvw;
  }
</style>
