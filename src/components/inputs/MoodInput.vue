<template>
  <div class="mood-input-list tap-highlight flex flex-column gap-1">
    <p
        v-if="label"
        class="input-label text-muted"
    >
      {{ label }}
    </p>

    <div
        v-for="mood in userMoods"
        :key="mood.value"
        class="mood-item flex gap-1 width-full"
    >
      <input
          type="radio"
          :name="name"
          :id="`${name}-${mood.value}`"
          :value="mood.value"
          v-model="model"
          class="cursor-pointer"
          required
      >

      <span class="flex gap-05 align-center width-full cursor-pointer">
        <app-icon
            :icon="mood.icon"
            size="40px"
        />

        <label
            :for="`${name}-${mood.value}`"
            class="truncate-single flex-grow-1 cursor-pointer"
        >
          {{ utils.getTranslate(`userMoods.${mood.value}.label`) }}
        </label>
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
  /**
   * @file MoodInput.vue
   * @author FacilCare Development Team
   *
   * @description
   * Mood select input. Select just one. Returns
   * a string that represents the mood.
   */

  import { userMoods } from "../../locales/projectConfig"
  import { useUtils } from "../../composables/useUtils"

  import AppIcon from "../icons/AppIcon.vue"

  // OPTIONS
  defineOptions({
    inheritAttrs: false
  })

  // MODEL
  const model = defineModel<string | null>({ default: null })

  // TYPES & INTERFACES
  interface MoodListProps {
    label?: string
    name?: string
  }

  // PROPS
  const props = withDefaults(defineProps<MoodListProps>(), {
    name: "mood"
  })

  const utils = useUtils()
</script>

<style scoped>
  .mood-input-list {
    background: var(--color-bg-subtle);

    box-shadow: var(--shadow-surrouding);

    padding-block: var(--spacing-md);
    padding-inline: var(--spacing-lg);
    border-radius: var(--radius-md);
  }

  .mood-item label {
    border-bottom: 1px solid var(--color-border-default);
    margin-bottom: 0.5em;
    padding-block: 0.5em;
  }
</style>
