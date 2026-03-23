<template>
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M15.75 8.2272L9.72209 13.9123C8.98363 14.6087 7.98206 15 6.93771 15C5.89336 15 4.89179 14.6087 4.15333 13.9123C3.41486 13.2158 3 12.2712 3 11.2862C3 10.3013 3.41486 9.35669 4.15333 8.66023L10.1812 2.97516C10.6735 2.51085 11.3413 2.25 12.0375 2.25C12.7337 2.25 13.4014 2.51085 13.8937 2.97516C14.3861 3.43946 14.6626 4.0692 14.6626 4.72584C14.6626 5.38247 14.3861 6.01221 13.8937 6.47652L7.85928 12.1616C7.61312 12.3937 7.27927 12.5242 6.93115 12.5242C6.58304 12.5242 6.24918 12.3937 6.00302 12.1616C5.75687 11.9294 5.61858 11.6146 5.61858 11.2862C5.61858 10.9579 5.75687 10.6431 6.00302 10.4109L11.5718 5.16505"
      stroke="#B9B9B9"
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
  name: 'BtnIcAttach',
  props: {
    isActive: {
      type: Boolean,
      default: false,
    },
    defaultColor: {
      type: String,
      default: '#fff',
    },
    activeColor: {
      type: String,
      default: '#B9B9B9',
    },
  },
  setup(props) {
    const store = useStore();
    const themeColor = computed(() => store.state.common.themeColor);

    return {
      themeColor,
    };
  },
};
</script>
