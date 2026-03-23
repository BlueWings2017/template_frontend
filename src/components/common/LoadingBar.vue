<template>
  <div class="loading-wrap" :style="{ display: isLoading ? 'block' : 'none' }">
    <div class="loading">
      <div class="line"></div>
    </div>
    <div class="back">&nbsp;</div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  isLoading: {
    type: Boolean,
    default: false,
  },
});
</script>
