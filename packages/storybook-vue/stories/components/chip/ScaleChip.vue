<template>
  <scale-chip
    :type="type"
    :variant="variant"
    :selected="selected"
    :label="label"
    :aria-checked-state="ariaCheckedState"
    :aria-role-title="ariaRoleTitle"
    :disabled="disabled"
    :styles="styles"
    :dismiss-text="dismissText"
    :checkmark-accessibility-title="checkmarkAccessibilityTitle"
    :checkmark-decorative="checkmarkDecorative"
    @scale-change="scaleChange"
    @scale-close="scaleClose"
  >
    <slot name="chip-icon"></slot>
    <slot />
  </scale-chip>
</template>

<script>
export default {
  emits: ['scale-change', 'scale-close'],
  props: {
    label: { type: String },
    type: { type: 'dynamic' | 'persistent', default: 'persistent' },
    variant: { type: 'standard' | 'outline', default: 'standard' },
    selected: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    styles: { type: 'switch' | 'radio' | 'option' | 'menuitemreadio' | 'menuitemcheckbox' | 'checkbox', default: 'switch'},
    ariaRoleTitle: { type: String },
    ariaCheckedState: { type: Boolean },
    dismissText: { type: String },
    checkmarkAccessibilityTitle: { type: String, default: 'success' },
    checkmarkDecorative: { type: Boolean, default: false },
  },
  methods: {
    scaleChange($event) {
      this.$emit('scale-change', $event);
    },
    scaleClose($event) {
      this.$emit('scale-close', $event);
    },
  },
};
</script>
