<template>
  <scale-textarea
    :name="name"
    :label="label"
    :rows="rows"
    :cols="cols"
    :helper-text="helperText"
    :invalid="invalid"
    :max-length="maxLength"
    :min-length="minLength"
    :placeholder="placeholder"
    :disabled="disabled"
    :readonly="readonly"
    :required="required"
    :counter="counter"
    :resize="resize"
    :value="value"
    :input-id="inputId"
    :transparent="transparent"
    :input-autofocus="inputAutofocus"
    :status="status"
    :variant="variant"
    @scale-input="scaleInput"
    @scale-change="scaleChange"
    @scale-focus="scaleFocus"
    @scale-blur="scaleBlur"
    @scale-keydown="scaleKeydown"
  >
    <slot></slot>
  </scale-textarea>
</template>

<script>
export default {
  props: {
    name: { type: String },
    label: { type: String },
    rows: { type: Number },
    cols: { type: Number },
    helperText: { type: String },
    invalid: { type: Boolean },
    maxLength: { type: Number },
    minLength: { type: Number },
    placeholder: { type: String },
    disabled: { type: Boolean },
    readonly: { type: Boolean },
    required: { type: Boolean },
    counter: { type: Boolean },
    resize: { type: String },
    value: { type: String },
    inputId: { type: String },
    transparent: { type: Boolean },
    inputAutofocus: { type: Boolean },
    styles: { type: String },
    ariaDetailsId: { type: String },
    status: { type: String },
    // 'informational' | 'warning' | 'danger' | 'success'
    variant: { type: String, default: 'informational' },
  },
  emits: [
    'scale-input',
    'scale-change',
    'scale-focus',
    'scale-blur',
    'scale-keydown',
  ],
  methods: {
    scaleInput($event) {
      this.$emit('scale-input', $event);
    },
    scaleChange($event) {
      this.$emit('scale-change', $event);
    },
    scaleFocus($event) {
      this.$emit('scale-focus', $event);
    },
    scaleBlur($event) {
      this.$emit('scale-blur', $event);
    },
    scaleKeydown($event) {
      this.$emit('scale-keydown', $event);
    },
  },
};
</script>
