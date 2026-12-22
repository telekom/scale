<template>
  <div>
    <slot name="trigger" />
    <slot />
  </div>
</template>

<script>
  export default {
    emits: ['scale-open', 'scale-close', 'scale-select'],
    props: {
      closeOnSelect: { type: Boolean, default: true },
      direction: { type: String, default: 'bottom-right' },
      styles: { type: String },
      triggerHasPopup: { type: Boolean, default: true}
    },
    methods: {
      emit() {
        this.$emit('scale-open')
        this.$emit('scale-close')
        this.$emit('scale-select')
      }
    }
  };
</script>
