<template>
  <app-item
      v-bind="baseProps"
      class="mood-content-item flex align-center gap-03"
  >
    <template #middleBox>
      <div class="mood-hero flex align-center gap-03 flex-grow-1">
        <app-icon
            :icon="props.moodIcon as string"
            size="50px"
        />

        <div class="mood-item-text flex-grow-1">
          <h3
              v-if="props.moodLabel"
              class="mood-item-label item-text-title truncate-single"
          >
            {{ moodLabel }}
          </h3>

          <span
              v-if="props.moodDescription.length"
              class="item-text-description flex flex-column">
          <span
              v-for="(item, index) in props.moodDescription"
              :key="index"
              :class="`desc-item${item}`"
              class="truncate-single text-muted"
          >
            {{ item }}
          </span>
        </span>
        </div>
      </div>
    </template>

    <template #rightBox>
      <icon-button
          v-if="props.hasDeleteIcon"
          class="delete-icon height-full"
          :icon="icons['delete-bin-fill']"
          :variant="ICON_BTN_VARIANT.DESTRUCTIVE"
          :borderRadius="'2xs'"
          icon-size="20px"
          @click.stop="$emit('delete')"
      />
    </template>
  </app-item>
</template>

<script setup lang="ts">
  /**
   * @file MoodItem.vue
   * @author FacilCare Development Team
   *
   * @description
   * Mood item card. Shows an icon and a label that
   * represents the current mood. Includes a button icon
   * that emits a delete event.
   *
   * @example
   * <mood-item
   *    v-for="item in weeklyFormattedData"
   *     key="item.id"
   *
   *    :moodLabel="getItemTitle(item)"
   *    :moodIcon="USER_MOOD_ICON[item.value.toUpperCase() as UserMood]"
   *    :mood-description="item.description"
   *  />
   */

  import { computed } from "vue"
  import { icons } from "../../assets/icons/icons"

  import type { AppButtonProps } from "../../interfaces/components/IButton"
  import type { MoodItemProps } from "../../interfaces/components/IContentItem"

  import { ICON_BTN_VARIANT } from "../../constants/components/buttons"
  import { BORDER_RADIUS } from "../../constants/sysStylish"
  import { USER_MOOD } from "../../constants/components/appItems"

  import IconButton from "../buttons/IconButton.vue"
  import AppItem from "./AppItem.vue"
  import AppIcon from "../icons/AppIcon.vue"

  // PROPS DEFAULT VALUES
  const baseProps = computed<AppButtonProps>(() => ({
    borderRadius: props.borderRadius,

    alignCenter: props.alignCenter,
    shadowFocus: props.shadowFocus
  }))

  const props = withDefaults(defineProps<MoodItemProps>(), {
    moodLabel: USER_MOOD.HAPPY,
    moodDescription: () => [],
    moodIcon: icons["mood-happy"],

    borderRadius: BORDER_RADIUS.NONE,
    hasDeleteIcon: true
  })
</script>

<style scoped>
  .mood-content-item {
    width: 100%;
  }

  .mood-hero {
    background: var(--color-bg-subtle);
    padding: var(--spacing-md);
    border-radius: var(--radius-xs);
}

  .item-text-description {
    font-size: var(--font-button-sm);
  }
</style>
