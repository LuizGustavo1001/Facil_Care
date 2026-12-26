<template>
  <div class="chart-container width-full overflow-hidden flex flex-column">
    <template v-if="parsedRecords.length">
      <v-chart
        class="chart width-full"
        :option="chartOptions"
        :autoresize="true"
      />
    </template>

    <p v-else>
      {{ utils.getTranslate(`charts.${SYS_PAGE.VITAL_SIGNS}.fallback`) }}
    </p>
  </div>
</template>

<script setup lang="ts">
  /**
   * @file VitalSignsChart.vue
   * @author FacilCare Development Team
   *
   * @description
   * A chart specific to represent Vital Signs. Loaded with features to format
   * the vital signs values based on the selected one.
   *
   * @example
   * <vital-signs-chart
   *    :type="currentMonitoring as string"
   *    :records="MonitoringRecord[]"
   * />
   */

  import { computed, ref, watch } from "vue"

  import VChart from "vue-echarts"

  import { use } from "echarts/core"
  import { LineChart } from "echarts/charts"
  import {
    GridComponent,
    TooltipComponent,
    LegendComponent,
  } from "echarts/components"
  import { CanvasRenderer } from "echarts/renderers"

  import type { EChartsOption } from "echarts"

  import { SYS_PAGE } from "../../../constants/sysPages"
  import { UNIT_TRANSLATABLE_ITEM } from "../../../constants/sysUnits"

  import type { TranslatableUnitItem } from "../../../types/sysUnits"
  import type { MonitoringRecord } from "../../../types/sysPages"

  import { currentLanguage } from "../../../composables/useLanguage"
  import { useUtils } from "../../../composables/useUtils"
  import { useDate } from "../../../composables/useDate"
  import { useUnitSystem } from "../../../composables/useUnitSystem"

  // ECHARTS REGISTRATION
  use([
    CanvasRenderer,
    LineChart,
    GridComponent,
    TooltipComponent,
    LegendComponent
  ])

  // INTERFACES
  export interface ParsedRecord {
    dateTime: string
    values: Record<string, number>
  }

  interface Props {
    type: string
    records?: MonitoringRecord[]
  }

  // COMPOSABLES
  const date = useDate()
  const unit = useUnitSystem()
  const utils = useUtils()

  // PROPS DEFAULT VALUES
  const props = withDefaults(defineProps<Props>(), ({
    records: () => []
  }))

  // STATES
  const parsedRecords = ref<ParsedRecord[]>([])

  // COMPUTED
  const currentUnit = computed<string>(() => unit.getUnit(props.type))

  const seriesKeys = computed(() => [
      ...new Set(
          parsedRecords.value.flatMap(record =>
            Object.keys(record.values)
          )
      )
  ])

  const chartOptions = computed<EChartsOption>(() => {
    const CSSVar = (variable: string) => {
      return utils.getCssVar(variable, document.body)
    }

    const textPrimary = CSSVar("--color-text-primary-muted")
    const backgroundColor = CSSVar("--color-bg-primary-alpha-90")
    const borderColor = CSSVar("--color-border-default-subtle")

    const chartColors = [
        CSSVar("--blue-500"),
        CSSVar("--orange-500"),
        CSSVar("--purple-500"),
        CSSVar("--red-500"),
        CSSVar("--cyan-500")
    ]

    return {
      animation: true,
      color: chartColors,

      tooltip: {
        confine: true,
        trigger: "axis",
        enterable: true,

        borderRadius: 12,
        backgroundColor: backgroundColor,

        borderColor: borderColor,
        borderWidth: 1,

        textStyle: {
          color: textPrimary,
          fontSize: 12,
          fontWeight: 500,
        },

        axisPointer: {
          type: "cross",
          animation: false,

          lineStyle: {
            width: 1,
            type: "dotted"
          },

          crossStyle: {
            width: 1,
            type: "dashed"
          },

          label: {
            precision: 0
          },
        },

        extraCssText: "" +
            "box-shadow: var(--shadow-focus); " +
            "backdrop-filter: blur(8px);",

        formatter: (params) => {
          const items = Array.isArray(params) ? params : [params]

          const index = items[0]?.dataIndex
          const fullDate = parsedRecords.value[index]?.dateTime

          const formattedDate = fullDate
              ? date.getFormatted(fullDate, false)
              : ""

          return [
            `<strong>${formattedDate}</strong>`,
            ...items.map(item =>
                `${item.marker} ${item.seriesName}: ${item.value ?? "-"} ${currentUnit.value}`
            )
          ].join("<br/>")
        }
      },

      legend: {
        bottom: 48,
        type: "scroll",
        textStyle: {
          color: textPrimary
        }
      },

      grid: {
        left: 0,
        right: 0,
        top: 32,
        bottom: 120,
        show: true,
        borderColor: borderColor,
        borderWidth: 1
      },

      xAxis: {
        type: "category",
        boundaryGap: false,

        name: utils.getTranslate(`charts.${SYS_PAGE.VITAL_SIGNS}.${props.type}.x_axis`),

        nameLocation: "middle",
        nameGap: 30,

        nameTruncate: {
          maxWidth: 200,
          ellipsis: '...'
        },
        nameTextStyle: {
          color: textPrimary
        },

        axisLabel: {
          hideOverlap: true,
          fontSize: 10,
          color: textPrimary
        },

        axisLine: {
          show: true,
          lineStyle: {
            color: borderColor,
            width: 1
          }
        },
        axisTick: {
          show: true,
          lineStyle: {
            color: borderColor
          }
        },
        splitLine: {
          show: false,
          lineStyle: {
            color: borderColor,
            type: "dashed"
          }
        }
      },

      yAxis: {
        type: "value",
        scale: true,

        name: `${utils.getTranslate(
            `charts.${SYS_PAGE.VITAL_SIGNS}.${props.type}.y_axis`
        )} (${currentUnit.value})`,

        nameLocation: "middle",
        nameGap: 30,
        nameTruncate: {
          maxWidth: 200,
          ellipsis: '...'
        },
        nameTextStyle: {
          color: textPrimary
        },

        axisLabel: {
          hideOverlap: true,
          fontSize: 10,
          color: textPrimary
        },

        axisLine: {
          show: true,
          lineStyle: {
            color: borderColor,
            width: 1
          }
        },
        axisTick: {
          show: false,
          lineStyle: {
            color: borderColor
          }
        },
        splitLine: {
          show: true,
          lineStyle: {
            color: borderColor,
            width: 1,
            type: "solid"
          }
        }
      },

      series: seriesKeys.value.map((key, index) => ({
        name: utils.getTranslate(
            `charts.${SYS_PAGE.VITAL_SIGNS}.${props.type}.values.${key}`
        ),

        type: "line",

        data: parsedRecords.value.map(record =>
            record.values[key] ?? null
        ),

        showSymbol: true,
        showAllSymbol: "auto",
        symbol: "rect",
        symbolSize: 6,

        connectNulls: false,

        smooth: 0.3,

        lineStyle: {
          color: chartColors[index % chartColors.length],
          width: 2,
          type: "solid",
          opacity: 0.8,
          cap: "round",
          join: "round"
        },

        itemStyle: {
          color: chartColors[index % chartColors.length],
        },

        areaStyle: {
          opacity: 0.08
        },

        emphasis: {
          focus: "series",
          scale: 1.3,
          lineStyle: {
            width: 4
          },
          itemStyle: {
            borderWidth: 3
          }
        },

        blur: {
          lineStyle: {
            opacity: 0.5
          }
        },

        animationDuration: 800,

        sampling: "lttb"
      }))
    }
  })

  // FUNCTIONS

  // Parses 'X/Y' to `{ systolic: X, diastolic: Y }`
  function parseBloodPressure(value: unknown): Record<string, number> | null {
    if (typeof value !== 'string') return null

    const match = value.match(
        /^\s*(\d+(?:[.,]\d+)?)\s*\/\s*(\d+(?:[.,]\d+)?)\s*$/
    )

    if (!match) return null

    return {
      systolic: Number(match[1].replace(',', '.')),
      diastolic: Number(match[2].replace(',', '.'))
    }
  }

  // Normalize a record's value into named numeric series
  function normalizeValues(value: unknown): Record<string, number> {
    let parsedValue = value

    if(props.type === SYS_PAGE.BLOOD_PRESSURE) {
      parsedValue = parseBloodPressure(parsedValue)
    }

    const isTranslatable = (UNIT_TRANSLATABLE_ITEM as readonly string[]).includes(props.type)

    if(isTranslatable) {
      parsedValue = Number(unit.toImperial(props.type as TranslatableUnitItem, parsedValue as string | number))
    }

    if(typeof parsedValue === "number") return { value: parsedValue }

    if(typeof parsedValue === "string") return { value: Number(parsedValue) }

    if(parsedValue && typeof parsedValue === "object" && !Array.isArray(parsedValue)){
      return Object.fromEntries(
          Object.entries(parsedValue).filter(
              ([, item]) => typeof item === "number"
          )
      ) as Record<string, number>
    }

    return {}
  }

  // WATCHERS
  // Updates the chart data
  watch(
      [
        () => props.records,
        () => props.type,
        currentLanguage
      ],
      ([records, type]) => {
        parsedRecords.value = records
            .filter(record => record.record === type)
            .map(record => ({
              dateTime: record.dateTime instanceof Date
                  ? record.dateTime.toISOString()
                  : String(record.dateTime),

              values: normalizeValues(record.value)
            }))
            .filter(record =>
                Object.keys(record.values).length > 0 &&
                !Number.isNaN(Date.parse(record.dateTime))
            )
            .sort(
                (a, b) =>
                    Date.parse(a.dateTime) - Date.parse(b.dateTime)
            )
      },
      {
        immediate: true,
        deep: true
      }
  )
</script>

<style scoped>
  .chart-container {
    min-width: 0;
    max-width: 100%;

    height: 300px;
  }

  .chart {
    flex: 1;

    min-width: 0;
    min-height: 0;
  }
</style>
