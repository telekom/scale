<script>
export default {
  props: {
    disabled: { type: Boolean, default: false },
    dismissable: { type: Boolean, default: false },
    href: String,
    dismissText: String,
    size: String,
    target: { type: String, default: '_self' },
    // 'cyan' | 'yellow' | 'green' | 'orange' | 'red' | 'violet' | 'brown' |
    // 'olive' | 'teal' | 'standard'
    color: { type: String, default: 'standard' },
    // 'strong' | 'standard'
    type: { type: String, default: 'standard' },
    styles: String,
  },
  emits: ['scale-close'],
  methods: {
    scaleClose($event) {
      this.$emit('scale-close', $event);
    },
  },
};
</script>
