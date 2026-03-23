<template>
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M4.375 10.5H2.91667C2.27233 10.5 1.75 10.0251 1.75 9.43939V5.72727C1.75 5.14151 2.27233 4.66666 2.91667 4.66666H11.0833C11.7277 4.66666 12.25 5.14151 12.25 5.72727V9.43939C12.25 10.0251 11.7277 10.5 11.0833 10.5H9.625"
      stroke="#555555"
      stroke-linejoin="round"
      :style="{ stroke: defaultColor }"
    />
    <path
      d="M4.08331 1.75H9.91665V4.66667H4.08331V1.75Z"
      stroke="#555555"
      stroke-linejoin="round"
      :style="{ stroke: defaultColor }"
    />
    <path
      d="M9.91669 6.41666H7.58335"
      stroke="#555555"
      stroke-linecap="round"
      stroke-linejoin="round"
      :style="{ stroke: defaultColor }"
    />
    <path
      d="M4.08331 8.75H9.91665V12.25H4.08331V8.75Z"
      stroke="#555555"
      stroke-linejoin="round"
      :style="{ stroke: defaultColor }"
    />
  </svg>
</template>

<script>
import { computed } from 'vue';
import { useStore } from 'vuex';
export default {
  name: 'BtnIcPrint',
  props: {
    isActive: {
      type: Boolean,
      default: false,
    },
    defaultColor: {
      type: String,
      default: `var(--color-body-text)`,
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
