<script>
export default {
  props: {
    href: String,
    styles: String,
    iconPosition: { type: String, default: 'after' },
    omitUnderline: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    download: { type: Boolean, default: false },
    hreflang: { type: String, default: null },
    ping: { type: String, default: null },
    referrerpolicy: { type: String, default: null },
    rel: { type: String, default: null },
    target: { type: String, default: null },
    type: { type: String, default: null },
    withIcon: { type: Boolean, default: false },
    innerTabindex: Number,
  },
  render() {
    return this.$slots.default?.();
  }
};
</script>

<style>
scale-link {
  font: var(--telekom-text-style-body);
}
</style>