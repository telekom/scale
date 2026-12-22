<template>
  <scale-segmented-button
    :size="size"
    :disabled="disabled"
    :multi-select="multiSelect"
    :invalid="invalid"
    :label="label"
    :helper-text="helperText"
    :full-width="fullWidth"
    :styles="styles"
    :selected-index="selectedIndex"
    :aria-label-translation="ariaLabelTranslation"
    :longest-button-width="longestButtonWidth"
    @scale-change="$emit('scale-change', $event)"
  >
    <slot></slot>
  </scale-segmented-button>
</template>

<script>
export default {
  // Re-emit the Scale event for Vue listeners. The Actions panel logs it
  // through the global decorator in .storybook/preview.js.
  emits: ['scale-change'],
  props: {
    size: { type: String, default: 'small' },
    disabled: { type: Boolean, default: false },
    multiSelect: { type: Boolean, default: false },
    invalid: { type: Boolean, default: false },
    label: { type: String },
    helperText: { type: String },
    fullWidth: { type: Boolean, default: false },
    styles: { type: String },
    selectedIndex: { type: Number },
    ariaLabelTranslation: { type: String },
    longestButtonWidth: { type: String },
  },
};
</script>
