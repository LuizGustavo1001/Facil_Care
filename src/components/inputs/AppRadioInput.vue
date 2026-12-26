<template>
  <input
      type="radio"
      :name="props.name ?? 'radio-input'"
      :id="props.id"

      :value="props.value"
      :checked="props.modelValue"
      :disabled="props.isDisabled"

      @change="handleChange"

      class="cursor-pointer flex-shrink tap-highlight"
  >
</template>

<script setup lang="ts">
  const props = defineProps<{
    modelValue?: boolean
    value?: string
    isDisabled?: boolean
    name?: string
    id?: string
  }>()

  const emit = defineEmits<{
    change: [value: string]
  }>()

  const handleChange = () => {
    emit("change", props.value ?? "")
  }
</script>

<style scoped>
  input[type="radio"] {
    appearance: none;
    background-color: transparent;

    position: relative;

    margin: 0;
    font: inherit;

    width: 1.15em;
    height: 1.15em;

    color: var(--color-border-default);
    border: 0.15em solid var(--color-border-default);
    border-radius: 50%;

    display: grid;
    place-content: center;
  }

  input[type="radio"]::before {
    content: "";

    transform: scale(0);

    width: 0.575em;
    height: 0.575em;

    border-radius: var(--radius-full);
    transition: 120ms transform ease-in-out;

    background-color: CanvasText;

    box-shadow: inset 1em 1em var(--color-text-brand);
  }

  input[type="radio"]:checked::before {
    transform: scale(1);
  }

  input[type="radio"]:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  input[type="radio"]:focus-visible {
    outline: max(2px, 0.15em) solid currentColor;
    outline-offset: max(2px, 0.15em);
  }
</style>