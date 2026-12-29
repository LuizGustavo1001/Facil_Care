<template>
  <div class="app-input-field hover">
    <!-- Text Area Input -->

    <!-- Label -->
    <label
        v-if="label"

        class="input-label"
        :for="computedId"
    >
      {{ label }}
    </label>

    <textarea
        v-model="model"
        v-bind="$attrs"

        :id="computedId"
        :name="name"
        :rows="rows"
        class="custom-textarea app-input width-full"
    />
  </div>
</template>

<script setup lang="ts">
  /**
   * @file RegularInput.vue
   * @author FacilCare Development Team
   *
   * @description
   * Reusable text area input. Can select the number
   * of rows that will be displayed.
   */

  import { computed } from "vue"

  // OPTIONS
  defineOptions({
    inheritAttrs: false
  })

  // MODEL
  const model = defineModel<string | number>({ default: "" })

  // TYPES & INTERFACES
  interface Props {
    label?: string
    id?: string
    name?: string
    rows?: string // number of lines within textarea
  }

  // PROPS DEFAULT VALUES
  const props = withDefaults(defineProps<Props>(), {
    rows: "2"
  })

  // COMPUTED PROPERTIES
  const computedId = computed<string | undefined>(() => {
    return props.id || (props.name ? `input-${props.name}` : undefined)
  })
</script>

<style scoped>
  .custom-textarea {
    resize: vertical;
    min-height: 80px;
  }
</style>
