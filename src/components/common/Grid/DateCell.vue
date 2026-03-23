<template>
  <div>
    <p v-if="!dataItem.inEdit">{{ formattedValue }}</p>
    <DatePicker
      v-else
      :value="parsedValue"
      @change="handleChange"
      :input-attrs="{ readonly: true }"
      @keydown.prevent
    />
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { DatePicker } from '@progress/kendo-vue-dateinputs';
import { defineProps, defineEmits } from 'vue';
import utils from '../../../utils/common.js';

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
});

//NOTE - Emits
const emit = defineEmits(['change']);

//NOTE - Computed
const value = computed(() => props.dataItem[props.field]);
const parsedValue = computed(() => {
  const value = props.dataItem[props.field];
  return value ? new Date(value) : null;
});
const formattedValue = computed(() => utils.formatDate(parsedValue.value));

//NOTE - Methods
const handleChange = event => {
  const newValue = event.value;
  emit('change', { field: props.field, value: newValue });
};
</script>
