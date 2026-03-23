<template>
  <p v-if="!dataItem.inEdit">{{ currentValue }}</p>
  <NumericTextBox
    v-else
    ref="numericInput"
    :value="currentValue"
    :spinners="false"
    @change="handleChange"
  />
</template>

<script setup>
import { ref, computed } from 'vue';
import { NumericTextBox } from '@progress/kendo-vue-inputs';
import { defineProps, defineEmits } from 'vue';

// Props
const props = defineProps({
  field: {
    type: String,
    required: true,
  },
  dataItem: {
    type: Object,
    required: true,
  },
});

// Emits
const emit = defineEmits(['change']);

// Computed properties
const currentValue = computed(() => props.dataItem[props.field]);

// Methods
function handleChange(e) {
  const newValue = e.value;
  emit('change', { field: props.field, value: newValue });
}
</script>

<style scoped>
/* Add any styles if necessary */
</style>
