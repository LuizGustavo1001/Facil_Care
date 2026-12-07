<template>
  <div class="mood-card flex flex-column gap-1 align-center relative">
    <Icon
        :icon="props.moodIcon"
        size="50px"
    />

    <span class="text-center flex flex-column gap-03">
      <span class="label truncate-single medium-weight">{{ moodLabel }}</span>
      <span v-if="props.moodDate" class="date text-muted">{{ moodDate }}</span>
    </span>

    <IconButton
        v-if="hasDeleteIcon"
        :icon="icons['delete-bin-line']"
        :variant="ICON_BTN_VARIANTS.DESTRUCTIVE"
        :borderRadius="BORDER_RADIUS.SMALL"
        size="20px"
        class="delete-icon absolute"
        @click.stop="$emit('delete')"
    />

  </div>
</template>

<style scoped>
  .mood-card {
    padding: var(--spacing-md);
    background: var(--color-bg-subtle);

    border-radius: var(--radius-lg);

    width: calc(100dvw - 1em);
    max-width: 250px;

    box-shadow: var(--shadow-surrouding);
  }

  .mood-card .label {
    font-size: var(--font-body-lg);
  }
  .mood-card .date {
    font-size: var(--font-body-sm);
  }

  .mood-card .delete-icon {
    top: 0.75em;
    right: 0.75em;
  }
</style>

<script setup lang="ts">
  import type { MoodIcon } from "../../../types/generals"

  import { USER_MOOD, USER_MOOD_ICON } from "../../../constants/generals"
  import { ICON_BTN_VARIANTS } from "../../../constants/components/buttons"
  import { BORDER_RADIUS } from "../../../constants/sysStyling"

  import { icons } from "../../../assets/icons/icons"

  import IconButton from "../../buttons/IconButton.vue"
  import Icon from "../../icons/Icon.vue"

  // TYPES & INTERFACES
  interface MoodCardProps {
    moodIcon?: MoodIcon
    moodLabel: string
    moodDate?: string
    hasDeleteIcon?: boolean
  }

  // PROPS WITH DEFAULTS
  const props = withDefaults(defineProps<MoodCardProps>(), {
    moodIcon: USER_MOOD_ICON.HAPPY,
    moodLabel: USER_MOOD.HAPPY,
    hasDeleteIcon: true
  })
</script>
