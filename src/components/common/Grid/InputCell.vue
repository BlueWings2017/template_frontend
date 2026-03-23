<template>
  <Input
    v-if="dataItem.inEdit && isEditable"
    type="text"
    :value="value"
    @input="handleChange"
  />
  <p v-else>{{ value }}</p>
</template>

<script setup>
import { computed } from 'vue';
import { Input } from '@progress/kendo-vue-inputs';
import { defineProps, defineEmits } from 'vue';

// Props
const props = defineProps({
  dataItem: Object,
  field: String,
  column: Object,
});

// Emits
const emit = defineEmits(['change']);

// Computed properties
const value = computed(() => props.dataItem[props.field]);

const isEditable = computed(() => {
  return props.column.editable !== false || props.dataItem.isNew;
});

// Methods
function handleChange(event) {
  const newValue = event.target.value;
  emit('change', { field: props.field, value: newValue });
}
</script>

<style scoped></style>
