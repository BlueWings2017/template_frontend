<template>
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M15.75 9H2.25"
      stroke="white"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M9 2.25V15.7501"
      stroke="white"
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
  name: 'BtnIcPlus',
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

    return {
      isTopMenu,
      themeColor,
    };
  },
};
</script>
