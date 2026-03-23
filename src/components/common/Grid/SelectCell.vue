<template>
  <div v-if="!dataItem.inEdit">{{ displayValue }}</div>
  <div v-else>
    <DropDownList
      :data-items="column.options"
      :text-field="'cdNm'"
      :data-item-key="'cd'"
      :value-field="'cd'"
      :value-primitive="true"
      :value="value"
      @change="handleChange"
    ></DropDownList>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { DropDownList } from '@progress/kendo-vue-dropdowns';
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
    required: true, // Array of objects with {cd, cdNm}
  },
});

// Emits
const emit = defineEmits(['change']);

// Computed properties
const value = computed(() => props.dataItem[props.field]);

const displayValue = computed(() => {
  const option = props.column.options.find(
    opt => opt.cd === props.dataItem[props.field]
  );
  return option ? option.cdNm : props.dataItem[props.field];
});

// Methods
function handleChange(event) {
  const newValue = event.value;
  emit('change', { field: props.field, value: newValue });
}
</script>
