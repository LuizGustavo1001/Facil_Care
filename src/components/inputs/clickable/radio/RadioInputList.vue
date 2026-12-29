<template>
  <div class="radio-input-list app-input-field">
    <p
      v-if="props.listLabel"
      class="input-label"
    >
      {{ props.listLabel }}
    </p>

    <div
      v-for="item in props.itemList"
      :key="item.value"
      class="radio-input-container flex gap-1 align-center"
    >
      <app-radio-input
          :model-value="model === item.value"
          :value="item.value"
          :name="props.name"
          :id="`${props.name}-${item.value}`"
          required
          @change="model = $event"
      />

      <!-- Radio Input Label -->
      <span class="flex gap-05 align-center width-full cursor-pointer no-tap-highlight">
        <app-icon
            v-if="item.icon"
            :icon="item.icon"
            size="40px"
        />

        <label
            :for="`${props.name}-${item.value}`"
            class="truncate-single flex-grow-1 cursor-pointer"
        >
          {{ getOptionLabelTranslated(item) }}
        </label>
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { useUtils } from "../../../../composables/useUtils"

  import AppRadioInput from "./AppRadioInput.vue"
  import AppIcon from "../../../icons/AppIcon.vue"

  // COMPOSABLES
  const utils = useUtils()

  // MODEL
  const model = defineModel<string | null>({ default: null })

  // INTERFACES
  interface RadioInput {
    value: string
    icon?: string
    label?: string
  }

  interface RadioInputListProps {
    listLabel?: string
    name: string
    itemList: RadioInput[]
  }

  const props = withDefaults(defineProps<RadioInputListProps>(), {
    itemList: () => [],
    listLabel: ""
  })

  const getOptionLabelTranslated = (option: RadioInput) => {
    const translated = utils.getTranslate(option.label as string)

    return translated
        ? translated
        : option.label
  }
</script>

<style scoped>
  .radio-input-list {
    padding-bottom: var(--spacing-md);

    gap: 1em !important;
  }

  .radio-input-container label {
    font-size: var(--font-body-sm);
    color: inherit;
  }
</style>