<template>
  <div class="blood-pressure-input flex flex-column gap-05 app-input-field">
    <label for="systolic-input" class="input-label">
      {{ utils.getTranslate(`utils.bloodPressure`) }}
    </label>

    <!-- Systolic input -->
    <regular-input
        v-model="computedSystolicValue"

        :label="`${utils.getTranslate(`utils.systolic`)} ${measurementUnit}`"
        input-id="systolic-input"
        input-name="systolic-input"
        :input-type="props.inputType"

        :required="true"
    />

    <!-- Diastolic input -->
    <regular-input
        v-model="computedDiastolicValue"

        :label="`${utils.getTranslate(`utils.diastolic`)} ${measurementUnit}`"
        input-id="diastolic-input"
        input-name="diastolic-input"
        :input-type="props.inputType"

        :required="true"
    />

    <!-- Hidden input to Concat both values -->
    <input
        type="hidden"
        :name="props.inputName"
        :value="formValue"
    />
  </div>

  {{ model }}
</template>

<script setup lang="ts">
  /**
   * @file BloodPressureInput.vue
   * @author FacilCare Development Team
   *
   * @description
   * Reusable blood pressure input, where the result uses
   * a hidden input that concat the both
   * values (diastolic and systolic) as string.
   */

  import { computed } from "vue"

  import type { BloodPressureInputProps } from "../../interfaces/components/IInput"

  import { useUtils } from "../../composables/useUtils"
  import { useUnitSystem } from "../../composables/useUnitSystem"

  import RegularInput from "./RegularInput.vue"

  // COMPOSABLES
  const utils = useUtils()
  const unit = useUnitSystem()

  // MODEL
  const model = defineModel<string>({
    default: ""
  })

  // PROPS WITH DEFAULTS
  const props = withDefaults(defineProps<BloodPressureInputProps>(), {
    inputType: "number",
    inputName: "value"
  })

  // COMPUTED
  const measurementUnit = computed(() => `(${unit.getUnit('bloodPressure')})`)

  // METHODS
  const updateModel = (field: "systolic" | "diastolic", value: string | number) => {
    const [systolic = "", diastolic = ""] = model.value.split("/")

    const values = {
      systolic,
      diastolic
    }

    values[field] = String(value)

    model.value = `${values.systolic}/${values.diastolic}`
  }

  // COMPUTED INPUTS
  const computedSystolicValue = computed({
    get() {
      const value = model.value.split("/")[0]

      return value ? Number(value) : ""
    },

    set(value: string | number) {
      updateModel("systolic", value)
    }
  })

  const computedDiastolicValue = computed({
    get() {
      const value = model.value.split("/")[1]

      return value ? Number(value) : ""
    },

    set(value: string | number) {
      updateModel("diastolic", value)
    }
  })

  const formValue = computed(() => {
    const [systolic, diastolic] = model.value.split("/")

    return systolic && diastolic
        ? `${systolic}/${diastolic}`
        : ""
  })
</script>

<style scoped>
  .blood-pressure-input {
    padding: var(--spacing-md);
  }
</style>
