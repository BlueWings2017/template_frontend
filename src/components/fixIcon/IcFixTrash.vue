<template>
  <svg
    width="16"
    height="17"
    viewBox="0 0 16 17"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M5.7142 5.16667V3.7C5.7142 3.38174 5.83461 3.07652 6.04894 2.85147C6.26327 2.62643 6.55396 2.5 6.85706 2.5H9.14278C9.44588 2.5 9.73657 2.62643 9.9509 2.85147C10.1652 3.07652 10.2856 3.38174 10.2856 3.7V5.16667M12.6666 5.16667L11.9999 13.3C11.9999 13.6183 11.8795 13.9235 11.6652 14.1485C11.4509 14.3736 11.1602 14.5 10.8571 14.5H5.14278C4.83967 14.5 4.54898 14.3736 4.33465 14.1485C4.12033 13.9235 3.99992 13.6183 3.99992 13.3L3.33325 5.16667H12.6666Z"
      stroke="#475663"
      :style="{ stroke: defaultColor }"
      stroke-width="1.33333"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M2.66675 5.16699H3.85193H13.3334"
      stroke="#475663"
      :style="{ stroke: defaultColor }"
      stroke-width="1.33333"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>

<script>
import { computed } from 'vue';
import { useStore } from 'vuex';

export default {
  name: 'IcFixTrash',
  props: {
    isActive: {
      type: Boolean,
      default: false,
    },
    defaultColor: {
      type: String,
      default: `var(--color-body-text)`,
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
