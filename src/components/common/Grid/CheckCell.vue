<template>
  <Checkbox
    v-if="!dataItem.inEdit && column.field !== 'selected'"
    :checked="value"
    :disabled="true"
  />
  <Checkbox v-else :checked="value" @change="handleChange" />
</template>

<script setup>
import { computed } from 'vue';
import { Checkbox } from '@progress/kendo-vue-inputs';
import { defineProps, defineEmits } from 'vue';

// Props
const props = defineProps({
  dataItem: {
    type: Object,
    required: true,
  },
  field: {
    type: String,
    required: true,
  },
  column: {
    type: Object,
    required: true,
  },
  checkValue: {
    type: Object,
    required: false,
    default: () => ({
      true: true,
      false: false,
    }),
  },
});

// Emits
const emit = defineEmits(['change', 'select']);

// Computed properties
const value = computed(
  () => props.dataItem[props.field] === props.checkValue.true
);

// Methods
function handleChange(event) {
  const newValue = event.value;
  if (props.column.field === 'selected') {
    event.dataItem = props.dataItem;
    emit('select', event);
  } else {
    emit('change', {
      field: props.field,
      value: newValue ? props.checkValue.true : props.checkValue.false,
    });
  }
}
</script>

<style scoped>
/* Add any styles if necessary */
</style>
