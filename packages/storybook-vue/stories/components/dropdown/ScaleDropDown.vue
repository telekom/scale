<template>
  <scale-dropdown
    :name="name"
    :label="label"
    :helper-text="helperText"
    :invalid="invalid"
    :variant="variant"
    :disabled="disabled"
    :required="required"
    :value="value"
    :size="size"
    :input-id="inputId"
    :visible-size="visibleSize"
    :controlled="controlled"
    @scaleInput="scaleInput"
    @scaleChange="scaleChange"
    @scaleFocus="scaleFocus"
    @scaleBlur="scaleBlur"
    @scaleKeyDown="scaleKeyDown"
  >
    <slot></slot>
  </scale-dropdown>
</template>

<script>
// Scale events are logged in the Actions panel by the global decorator in
// .storybook/preview.js; this wrapper only re-emits them.
export default {
  emits: ['scaleInput', 'scaleChange', 'scaleFocus', 'scaleBlur', 'scaleKeyDown'],
  props: {
    name: { type: String },
    label: { type: String },
    helperText: { type: String },
    invalid: { type: Boolean },
    variant: { type: String },
    disabled: { type: Boolean },
    required: { type: Boolean },
    value: { type: String },
    inputId: { type: String },
    visibleSize: { type: Number },
    controlled: { type: Boolean },
    styles: { type: String },
    size: { type: String },
    ariaDetailsId: { type: String },
  },
  methods: {
    scaleInput($event) {
      this.$emit('scaleInput', $event);
    },
    scaleChange($event) {
      this.$emit('scaleChange', $event);
    },
    scaleFocus($event) {
      this.$emit('scaleFocus', $event);
    },
    scaleBlur($event) {
      this.$emit('scaleBlur', $event);
    },
    scaleKeyDown($event) {
      this.$emit('scaleKeyDown', $event);
    },
  },
};
</script>
