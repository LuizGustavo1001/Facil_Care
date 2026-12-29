<template>
  <router-link
      :to="props.href"
      class="edit-link"
  >
    <app-icon :icon="iconFill['pencil']" />
    {{ utils.getTranslate(`utils.edit`) }}
  </router-link>
</template>

<script setup lang="ts">
  import { computed }  from "vue"

  import { iconFill } from "../../../assets/icons/iconFill"

  import { useUtils } from "../../../composables/useUtils"

  import type { ComponentSize } from "../../../types/sysStylish"
  import type { EditLinkVariant } from "../../../types/components/elements"

  import { EDIT_LINK_VARIANT } from "../../../constants/components/elements"

  import AppIcon from "../../icons/AppIcon.vue"

  // COMPOSABLES
  const utils = useUtils()

  // INTERFACES
  interface EditLinkProps {
    variant?: EditLinkVariant
    href: string
    iconPosition?: "left" | "right"
    iconSize?: ComponentSize
  }

  // PROPS WITH DEFAULTS
  const props = withDefaults(defineProps<EditLinkProps>(), {
    variant: EDIT_LINK_VARIANT.PRIMARY,
    iconPosition: "left",
    iconSize: "25px"
  })

  // COMPUTED
  const computedIconPosition = computed(() => {
    return props.iconPosition === "right"
      ? "row-reverse"
      : "row"
  })
</script>

<style scoped>
  .edit-link {
    color: var(--color-text-brand);

    font-weight: var(--bold-weight);
    font-size: var(--font-caption);

    display: flex;
    flex-direction: v-bind(computedIconPosition);
    align-items: center;
    gap: 0.5em;
  }
</style>