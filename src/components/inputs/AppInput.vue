<template>
  <input
      :id="props.inputId"
      v-model="formattedModel"
      :type="props.inputType"
      :name="props.inputName"
      v-bind="$attrs"
      class="app-input"
  />
</template>

<script setup lang="ts">
  /**
   * @file AppInput.vue
   * @author FacilCare Development Team
   *
   * @description
   * Base input component. NOT supose to
   * be standalone instantiated.
   */

  import { computed } from "vue"

  import type { AppInputProps } from "../../interfaces/components/IInput"

  import { useDate } from "../../composables/useDate"
  import { usePhone } from "../../composables/usePhone"

  // OPTIONS
  defineOptions({
    inheritAttrs: false
  })

  // MODEL
  const model = defineModel<string | number>({
    default: ""
  })

  // PROPS WITH DEFAULTS
  const props = withDefaults(defineProps<AppInputProps>(), {
    inputType: "text"
  })

  // COMPOSABLES
  const date = useDate()
  const phone = usePhone()

  // V-model interceptor - format input value
  const formattedModel = computed<string | number>({
    get() {
      const value = model.value ?? ""

      if (props.inputType === "datetime-local" && value) {
        return date.getCurrentDateTimeLocal(String(value))
      }

      if (props.inputType === "tel" && value) {
        return phone.formatPhone(String(value))
      }

      return value
    },

    set(newValue) {
      if (props.inputType === "tel") {
        model.value = phone.trimPhone(String(newValue))
        return
      }

      model.value = newValue
    }
  })
</script>

<style scoped></style>
