<template>
  <div class="app-input-field hover tap-highlight">
    <!-- Select Input -->

    <!-- Label -->
    <label
        v-if="label"
        class="input-label"
        :for="computedId"
    >
      {{ label }}
    </label>

    <select
        :id="computedId"
        v-model="model"
        :name="props.name"
        v-bind="$attrs"
        class="cursor-pointer app-input"
    >
      <!-- 1. Default Option -->
      <option value="" disabled hidden>
        {{ utils.getTranslate(`utils.selectOption`) }}...
      </option>

      <!-- 2. Specific Option(s) -->
      <slot>
        <!-- Fallback: render via Prop if slot not specified -->
        <template v-if="normalizedOptions.length">
          <option
              v-for="opt in normalizedOptions"
              :key="opt.value"
              :value="opt.value"
          >
            {{ opt.label }}
          </option>
        </template>
      </slot>
    </select>
  </div>
</template>

<script setup lang="ts">
  /**
   * @file AppSelect.vue
   * @author FacilCare Development Team
   *
   * @description
   * Select input
   */

  import { computed } from "vue"
  import { useUtils } from "../../../composables/useUtils"
  
  import type { SelectOptionItem } from "../../../types/components/inputs"

  import type {NormalizedOption} from "../../../interfaces/components/IInput";

  // OPTIONS
  defineOptions({
    inheritAttrs: false
  })

  interface AppSelectProps {
    label?: string
    for?: string
    name?: string
    options?: SelectOptionItem[] | Record<string, string | number>
  }

  // MODEL
  const model = defineModel<string | number>({
    default: ""
  })

  // PROPS DEFAULT VALUES
  const props = withDefaults(defineProps<AppSelectProps>(), {
    options: () => []
  })

  // COMPOSABLES
  const utils = useUtils()

  // COMPUTED PROPERTIES
  const computedId = computed<string | undefined>(() => {
    return props.for || (props.name ? `input-${props.name}` : undefined)
  })

  // Normalize Objects and Arrays [{ label, value }]
  const normalizedOptions = computed<NormalizedOption[]>(() => {
    if (Array.isArray(props.options)) {
      return props.options.map(opt => {
        if (typeof opt === 'object' && opt !== null) {
          return {
            label: opt.placeholder ?? opt.label ?? opt.value,
            value: opt.value
          }
        }

        // String or number
        return {
          label: opt,
          value: opt
        }
      })
    }

    // Object Record (key: value)
    if (props.options && typeof props.options === 'object') {
      return Object.entries(props.options).map(([value, label]) => ({
        label,
        value
      }))
    }

    return []
  })
</script>

<style scoped></style>
