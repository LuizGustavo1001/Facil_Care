<template>
<span
    class="day-period-greetings"
    :data-color="inheritColor ? '' : date.getDayPeriodColor()"
>
  {{ computedGreetings }}{{ suffix }}
</span>
</template>

<script setup lang="ts">
  import { computed } from "vue"

  // COMPOSABLES
  import { useUtils } from "../../composables/useUtils"
  import { useDate } from "../../composables/useDate"

  const utils = useUtils()
  const date = useDate()

  interface DayPeriodGreetingsProps {
    suffix?: string,
    inheritColor?: boolean
  }

  const props = withDefaults(defineProps<DayPeriodGreetingsProps>(), {
    inheritColor: false
  })

  const computedGreetings = computed(() => {
    const dayPeriodLabel = date.getDayPeriod()

    return utils.getTranslate(`dayPeriod.greetings.${dayPeriodLabel}`)
  })
</script>

<style scoped>
  .day-period-greetings {
    font-size: var(--font-heading);
    color: inherit;
  }
  .day-period-greetings[data-color="blue"] {
    color: var(--color-text-blue);
  }
  .day-period-greetings[data-color="orange"] {
    color: var(--color-text-orange);
  }
  .day-period-greetings[data-color="purple"] {
    color: var(--color-text-purple);
  }
</style>