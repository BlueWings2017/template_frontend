<template>
  <svg
    width="18"
    height="18"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12.25 10.1758C12.25 10.4164 12.1494 10.6472 11.9704 10.8174C11.7914 10.9876 11.5486 11.0832 11.2955 11.0832H2.70455C2.45138 11.0832 2.20859 10.9876 2.02958 10.8174C1.85057 10.6472 1.75 10.4164 1.75 10.1758V5.18502C1.75 4.94436 1.85057 4.71356 2.02958 4.54339C2.20859 4.37322 2.45138 4.27762 2.70455 4.27762H4.61364L5.56818 2.9165H8.43182L9.38636 4.27762H11.2955C11.5486 4.27762 11.7914 4.37322 11.9704 4.54339C12.1494 4.71356 12.25 4.94436 12.25 5.18502V10.1758Z"
      :stroke="strokeColor"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M7 9.3335C7.9665 9.3335 8.75 8.54999 8.75 7.5835C8.75 6.617 7.9665 5.8335 7 5.8335C6.0335 5.8335 5.25 6.617 5.25 7.5835C5.25 8.54999 6.0335 9.3335 7 9.3335Z"
      :stroke="strokeColor"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>

<script>
import { computed } from 'vue';
import { useStore } from 'vuex';

export default {
  name: 'BtnIcCamera',
  props: {
    isActive: {
      type: Boolean,
      default: false,
    },
    defaultColor: {
      type: String,
      default: `var(--color-primary-light)`,
    },
    activeColor: {
      type: String,
      default: `var(--color-tab-content)`,
    },
  },
  setup(props) {
    const store = useStore();
    const isTopMenu = computed(() => store.state.common.isTopMenu);
    const themeColor = computed(() => store.state.common.themeColor);

    const strokeColor = computed(() => {
      return props.isActive ? props.activeColor : props.defaultColor;
    });

    return {
      isTopMenu,
      themeColor,
      strokeColor,
    };
  },
};
</script>
