<template>
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M3 9.00045L6.71231 12.7128L14.6673 4.75781"
      :stroke="strokeColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>

<script>
import { computed } from 'vue';
import { useStore } from 'vuex';

export default {
  name: 'BtnIcCheck',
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
