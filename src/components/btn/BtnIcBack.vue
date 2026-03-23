<template>
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M5.25 9.75L2.25 6.75L5.25 3.75"
      :stroke="isTopMenu ? defaultColor : activeColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M8.25 14.25H12C14.0711 14.25 15.75 12.5711 15.75 10.5C15.75 8.42893 14.0711 6.75 12 6.75H2.25"
      :stroke="isTopMenu ? defaultColor : activeColor"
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
  name: 'BtnIcBack',
  props: {
    isActive: {
      type: Boolean,
      default: false,
    },
    defaultColor: {
      type: String,
      default: 'var(--color-primary-light)',
    },
    activeColor: {
      type: String,
      default: 'var(--color-tab-content)',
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
