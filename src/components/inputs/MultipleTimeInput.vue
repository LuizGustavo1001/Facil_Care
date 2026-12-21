<template>
  <div class="app-input-field multiple-time-input">
    <!-- Multiple Time Input -->
    <label
        v-if="label"
        :for="computedId"
        class="input-label"
    >
      {{ label }}
    </label>

    <div class="flex flex-column gap-05">
      <div
        v-for="(time, index) in timeValues"
        :key="index"
        class="time-input-row flex align-center justify-center gap-05"
      >
        <app-input
          v-bind="$attrs"

          class="alt-input-attr active-border active-border-fcs flex-grow-1 medium-weight"

          :id="index === 0 ? computedId : `${computedId}-${index}`"
          :name="`${props.name || 'time'}[]`"
          input-type="time"
          :readonly="readonly"

          :model-value="time"
          @update:model-value="updateTime(index, String($event))"
        />

        <icon-button
            v-if="timeValues.length > 1 && !readonly"

            class="remove-time-btn"

            :tag="BUTTON_TAG.BUTTON"
            :icon="iconFill['delete-bin']"
            :variant="ICON_BTN_VARIANT.DESTRUCTIVE"
            size="20px"
            type="button"

            @click.stop="removeTime(index)"
        />
      </div>

      <action-button
          v-if="!readonly"

          class="add-time-btn width-fit"
          style="align-self: flex-end"

          :tag="BUTTON_TAG.BUTTON"
          type="button"

          :variant="ACTION_BUTTON_VARIANT.PRIMARY"

          :title="t(`utils.addSchedule`)"
          :title-font-size="BUTTON_FONT_SIZE.SMALL"

          :padding="BUTTON_PADDING.MEDIUM"
          :borderRadius="BORDER_RADIUS.SMALL"

          :left-icon="icons.add"
          left-icon-size="20px"

          @click.stop="addTime"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
  /**
   * @file MultipleTimeInput.vue
   * @author FacilCare Development Team
   *
   * @description
   * Time input wrapper. Can add more than one input
   * by clicking at the 'addTime' button.
   */

  import { computed } from "vue"

  import { icons } from "../../assets/icons/icons.js"
  import { iconFill }  from "../../assets/icons/iconFill"

  import {
    ACTION_BUTTON_VARIANT,
    BUTTON_FONT_SIZE,
    BUTTON_PADDING,
    ICON_BTN_VARIANT
  } from "../../constants/components/buttons"
  import { BORDER_RADIUS } from "../../constants/sysStylish"
  import { BUTTON_TAG } from "../../constants/components/tags"

  import { useI18n } from "vue-i18n"
  import { useDate } from "../../composables/useDate"

  import type { MultipleTimeInputProps } from "../../interfaces/components/IInput"

  import IconButton from "../buttons/IconButton.vue"
  import ActionButton from "../buttons/ActionButton.vue"
  import AppInput from "./AppInput.vue"


  // OPTIONS
  defineOptions({
    inheritAttrs: false
  })


  // MODEL
  const model = defineModel<string[]>({
    default: () => [""]
  })

  // COMPOSABLES
  const { t } = useI18n()
  const date = useDate()

  // PROPS DEFAULT VALUES
  const props = withDefaults(defineProps<MultipleTimeInputProps>(), {
    readonly: false
  })

  // COMPUTED PROPERTIES
  const computedId = computed<string | undefined>(() => {
    return props.for || (props.name ? `input-${props.name}` : undefined)
  })

  // Keep at least one input visible
  const timeValues = computed<string[]>(() => {
    return model.value.length ? model.value : [""]
  })

  // METHODS
  function updateTime(index: number, value: string): void {
    const updatedTimes = [...timeValues.value]
    updatedTimes[index] = value

    model.value = updatedTimes
  }

  function addTime(): void {
    model.value = [...timeValues.value, date.dateToTime()]
  }

  function removeTime(index: number): void {
    if(timeValues.value.length <= 1) {
      model.value = [""]
      return
    }

    model.value = timeValues.value.filter((_, i) => i !== index)
  }
</script>

<style scoped>
  .app-input-field {
    padding-bottom: var(--spacing-md);
  }

  .alt-input-attr {
    border-radius: var(--radius-xs);
    border: 2px solid var(--color-border-default);

    padding: var(--spacing-md);
    font-weight: var(--medium-weight);
    font-size: var(--font-label-md);
    color: var(--color-text-primary-muted);

    background: transparent;

    transition: all 0.2s ease;
  }

  .alt-input-attr:focus {
    color: var(--color-text-brand);
    border-color: var(--color-border-brand);
  }
</style>
