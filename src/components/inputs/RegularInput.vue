<template>
  <div class="app-input-field regular-input">
    <!-- Label -->
    <label
        v-if="label"
        class="input-label text-muted"
        :for="computedId"
    >
      {{ label }}
    </label>

    <!-- Input -->
    <app-input
        v-model="model"
        v-bind="$attrs"

        :input-id="computedId"
        :input-type="inputType"
        :input-name="inputName"
    />
  </div>
</template>

<script setup lang="ts">
  /**
   * @file RegularInput.vue
   * @author FacilCare Development Team
   *
   * @description
   * Reusable regular input.
   */

  import { computed } from "vue"

  import AppInput from "./AppInput.vue"
  import type { RegularInputProps } from "../../interfaces/components/IInput"

  // OPTIONS
  defineOptions({
    inheritAttrs: false
  })

  // MODEL
  const model = defineModel<string | number>({
    default: ""
  })

  // PROPS
  const props = withDefaults(defineProps<RegularInputProps>(), {
    inputType: "text"
  })

  // COMPUTED
  // Make sure that input ID matches label id
  const computedId = computed<string | undefined>(() => {
    return props.for || (props.inputName ? `input-${props.inputName}` : undefined)
  })
</script>

<style scoped></style>
