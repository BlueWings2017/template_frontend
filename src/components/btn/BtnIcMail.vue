<template>
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M2.25 5.25C2.25 4.42157 2.92157 3.75 3.75 3.75H14.25C15.0784 3.75 15.75 4.42157 15.75 5.25V12.75C15.75 13.5784 15.0784 14.25 14.25 14.25H3.75C2.92157 14.25 2.25 13.5784 2.25 12.75V5.25Z"
      stroke="#475663"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M15.75 5.25L9 9.75L2.25 5.25"
      stroke="#475663"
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
  name: 'BtnIcMail',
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
