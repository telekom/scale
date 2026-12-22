<template>
  <scale-modal
    :heading="heading"
    :size="size"
    :opened="opened"
    :duration="duration"
    :close-button-label="closeButtonLabel"
    :close-button-title="closeButtonTitle"
    :omit-close-button="omitCloseButton"
    :align-actions="alignActions"
    :styles="styles"
    :allow-injecting-style-to-body="allowInjectingStyleToBody"
    @scale-close="scaleClose"
    @scale-open="scaleOpen"
    @scale-before-close="scaleBeforeClose"
  >
    <slot name="close"></slot>
    <slot></slot>
    <slot name="actions"></slot>
  </scale-modal>
</template>

<script>
export default {
  props: {
    heading: { type: String, default: 'Today is your lucky day' },
    size: String,
    opened: Boolean,
    duration: { type: Number, default: 200 },
    closeButtonLabel: String,
    closeButtonTitle: String,
    omitCloseButton: { type: Boolean, default: false },
    alignActions: { type: String, default: 'right' },
    allowInjectingStyleToBody: Boolean,
    styles: { type: String },
  },
  emits: ['scale-open', 'scale-before-close', 'scale-close'],
  methods: {
    scaleOpen($event) {
      this.$emit('scale-open', $event);
    },
    scaleBeforeClose($event) {
      this.$emit('scale-before-close', $event);
    },
    scaleClose($event) {
      this.$emit('scale-close', $event);
    },
  },
};
</script>
