<template>
  <scale-rating-stars
    :max-rating="maxRating"
    :max="max"
    :min-rating="minRating"
    :rating="rating"
    :star-size="starSize"
    :size="size"
    :disabled="disabled"
    :aria-label-translation="ariaLabelTranslation"
    :label="label"
    :readonly="readonly"
    :info-text="infoText"
    :hide-label="hideLabel"
    @scale-change="$emit('scale-change', $event)"
  >
  </scale-rating-stars>
</template>

<script>
export default {
  // Re-emit the Scale event for Vue listeners. The Actions panel logs it
  // through the global decorator in .storybook/preview.js.
  emits: ['scale-change'],
  props: {
    maxRating: { type: Number, default: 5 },
    max: { type: Number, default: 5 },
    minRating: { type: Number, default: 0 },
    rating: { type: Number, default: 3 },
    starSize: { type: String, default: 'large' },
    size: { type: String, default: 'large' },
    disabled: { type: Boolean, default: false },
    ariaLabelTranslation: { type: String },
    label: { type: String, default: 'Rating' },
    infoText: { type: String },
    hideLabel: { type: Boolean, default: false },
    readonly: { type: Boolean, default: false },
  },
};
</script>
