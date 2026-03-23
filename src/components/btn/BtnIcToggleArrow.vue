<template>
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M14.25 6.75L9 12L3.75 6.75"
      stroke="#555555"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      :style="{ stroke: themeColor === 'dark' ? defaultColor : activeColor }"
    />
  </svg>
</template>

<script>
import { computed } from 'vue';
import { useStore } from 'vuex';
export default {
  name: 'MenuIcon',
  props: {
    isActive: {
      type: Boolean,
      default: false,
    },
    defaultColor: {
      type: String,
      default: `#fff`,
    },
    activeColor: {
      type: String,
      default: `#555`,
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
