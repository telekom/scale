<template>
  <scale-loading-spinner
    :variant="variant"
    :alignment="alignment"
    :accessibility-title="accessibilityTitle"
    :text="text"
    :size="size"
  >
  </scale-loading-spinner>
</template>

<script>
export default {
  props: {
    variant: { type: String, default: 'primary' },
    alignment: {
      type: String,
      default: 'horizontal',
    },
    text: { type: String },
    accessibilityTitle: { type: String },
    size: { type: String, default: 'small' },
  },
};
</script>
