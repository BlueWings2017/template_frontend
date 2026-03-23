<template>
  <div class="stack-row" style="gap: 10px; max-width: 100%">
    <Button
      v-for="button in config.buttons"
      :key="button.label"
      :theme-color="'primary'"
      @click="() => handleAction(button.action)"
    >
      {{ button.label }}
    </Button>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { Button } from '@progress/kendo-vue-buttons';

// Props
const props = defineProps({
  dataItem: {
    type: Object,
    required: true,
  },
  column: {
    type: Object,
    required: true,
  },
});

const config = computed(() => props.column.config);

function handleAction(action) {
  if (typeof action === 'function') {
    action(props.dataItem);
  } else {
    console.warn('Action is not a function');
  }
}
</script>

<style scoped>
.stack-row {
  display: flex;
  flex-direction: row;
  align-items: center;
}
</style>
