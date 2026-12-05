<template>
  <div class="app-input-field">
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
        :id="computedId"
        v-model="model"
        :name="name"
        :rows="rows"
        class="custom-textarea app-input width-full"
        v-bind="$attrs"
    />
  </div>
</template>

<style scoped>
  .custom-textarea {
    resize: vertical;
    min-height: 80px;
  }
</style>

<script setup lang="ts">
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