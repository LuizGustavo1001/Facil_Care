<template>
  <div class="medication-progress-chart">
    <v-chart
      v-if="total > 0"

      :option="chartOptions"
      :autoresize="true"

      class="chart"
    />

    <p v-else class="chart-fallback">
      {{ utils.getTranslate(`utils.notFoundCard.noMedicinesToday`)  }}
    </p>
  </div>
</template>

<script setup lang="ts">
  import { computed } from "vue"
  import VChart from "vue-echarts"

  import { use } from "echarts/core"
  import { PieChart } from "echarts/charts"
  import { LegendComponent, TooltipComponent } from "echarts/components"
  import { CanvasRenderer } from "echarts/renderers"

  import type { EChartsOption } from "echarts"

  import { useUtils } from "../../composables/useUtils"
  import { currentScheme } from "../../composables/useColorScheme"

  // ECHARTS REGISTRATION
  use([
    CanvasRenderer,
    PieChart,
    TooltipComponent,
    LegendComponent
  ])

  // INTERFACES
  interface Props {
    administered: number
    total: number
  }

  // PROPS
  const props = defineProps<Props>()

  // COMPOSABLES
  const utils = useUtils()

  // HELPERS
  const labels = {
    administered: utils.getTranslate(`utils.administered`),
    pending: utils.getTranslate(`utils.pending`),
  }

  // COMPUTED
  const total = computed(() => Math.max(props.total, 0))
  const administered = computed(() => Math.min(Math.max(props.administered, 0), total.value))
  const pending = computed(() => total.value - administered.value)
  const percentage = computed(() =>
      total.value > 0
          ? Math.round((administered.value / total.value) * 100)
          : 0
  )

  const chartOptions = computed<EChartsOption>(() => {
    void currentScheme.value

    const getVar = (name: string) => utils.getCssVar(name, document.body)

    const textPrimary = getVar("--color-text-primary")
    const textMuted = getVar("--color-text-primary-muted")
    const brandColor = getVar("--color-text-brand")
    const pendingColor = getVar("--color-border-default-subtle")
    const backgroundColor = getVar("--color-bg-primary-alpha-90")
    const borderColor = getVar("--color-border-default-subtle")
    const fontFamily = getVar("--font-default") || "inherit"

    const hasBothSlices = administered.value > 0 && pending.value > 0

    return {
      animation: true,
      animationDuration: 500,
      animationEasing: "cubicOut",

      textStyle: {
        fontFamily
      },

      tooltip: {
        trigger: "item",
        confine: true,

        borderRadius: 12,
        backgroundColor,
        borderColor,
        borderWidth: 1,

        textStyle: {
          color: textPrimary,
          fontFamily,
          fontSize: 13,
          fontWeight: 500,
        },

        extraCssText: "" +
            "box-shadow: var(--shadow-focus); " +
            "backdrop-filter: blur(8px);",

        formatter: (params: unknown) => {
          const p = params as { name: string; value: number; percent: number }
          return `<strong>${p.name}</strong><br/>${p.value} de ${total.value} (${p.percent}%)`
        },
      },

      legend: {
        type: "plain",

        orient: "horizontal",
        bottom: 0,
        left: "center",

        icon: "circle",

        itemWidth: 10,
        itemHeight: 10,
        itemGap: 20,

        textStyle: {
          color: textMuted,
          fontFamily,
          fontSize: 13,
          fontWeight: 600,
        },

        data: [labels.administered, labels.pending],
      },

      series: [
        {
          type: "pie",

          radius: ["64%", "80%"],
          center: ["50%", "42%"],

          startAngle: 90,
          clockwise: true,

          avoidLabelOverlap: false,
          stillShowZeroSum: false,

          label: {
            show: true,
            position: "center",

            formatter: () =>
                `{percentage|${percentage.value}%}\n{count|${administered.value}/${total.value}}`,

            rich: {
              percentage: {
                color: textPrimary,
                fontFamily,
                fontSize: 28,
                fontWeight: "bold",
                lineHeight: 34,
                align: "center",
              },

              count: {
                color: textMuted,
                fontFamily,
                fontSize: 12,
                fontWeight: 500,
                lineHeight: 18,
                align: "center",
              },
            }
          },

          labelLine: {
            show: false
          },

          itemStyle: {
            borderWidth: 0,
            borderRadius: hasBothSlices ? 6 : 0
          },

          emphasis: {
            scale: true,
            scaleSize: 3,
            label: {
              show: true,
            },
          },

          data: [
            {
              name: labels.administered,
              value: administered.value,
              itemStyle: {
                color: brandColor
              }
            },
            {
              name: labels.pending,
              value: pending.value,
              itemStyle: {
                color: pendingColor
              }
            }
          ]
        }
      ]
    }
  })
</script>

<style scoped>
  .medication-progress-chart {
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;

    display: flex;
    align-items: center;
    justify-content: center;
  }

  .chart {
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 200px;
  }

  .chart-fallback {
    color: var(--color-text-primary-muted);
    text-align: center;
  }
</style>