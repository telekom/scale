<template>
  <scale-switch
    :name="name"
    :label="label"
    :disabled="disabled"
    :input-id="inputId"
    :checked="checked"
    :size="size"
    :styles="styles"
    style="--color-on: blue"
    @scale-change="$emit('scale-change', $event)"
  >
  </scale-switch>
</template>

<script>
export default {
  // Re-emit the Scale event for Vue listeners. The Actions panel logs it
  // through the global decorator in .storybook/preview.js.
  emits: ['scale-change'],
  props: {
    disabled: { type: Boolean, default: false },
    inputId: { type: String },
    checked: { type: Boolean, default: false },
    label: String,
    size: String,
    name: String,
    styles: String,
  },
};
</script>
