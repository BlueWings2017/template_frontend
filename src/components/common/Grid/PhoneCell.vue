<template>
  <p v-if="!dataItem.inEdit">{{ formattedValue }}</p>
  <Input
    v-else
    type="text"
    ref="numericInput"
    :value="currentValue"
    @input="handleInput"
    @blur="handleBlur"
    minlength="10"
    maxlength="11"
  />
</template>

<script setup>
import { computed, ref } from 'vue';
import { Input } from '@progress/kendo-vue-inputs';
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

const formattedValue = computed(() => {
  const value = props.dataItem[props.field]
    ? props.dataItem[props.field].toString()
    : '';
  if (value.length === 10) {
    return `${value.slice(0, 3)}-${value.slice(3, 6)}-${value.slice(6)}`;
  } else if (value.length === 11) {
    return `${value.slice(0, 3)}-${value.slice(3, 7)}-${value.slice(7)}`;
  }
  return value;
});

// Methods
function handleInput(event) {
  const newValue = event.target.value.replace(/\D/g, '');
  if (newValue.length <= 11) {
    emit('change', { field: props.field, value: newValue });
  }
}

function handleBlur() {
  const value = currentValue.value;
  if (value.length < 10 || value.length > 11) {
    alert('Phone number must be 10 or 11 digits long');
  }
}
</script>

<style scoped>
/* Add any styles if necessary */
</style>
