<template>
  <p>{{ formattedValue }}</p>
</template>

<script setup>
import { computed } from 'vue';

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
});

const formattedValue = computed(() => {
  const { column, dataItem, field } = props;
  if (column.agg && dataItem.aggregates) {
    const aggregateValue = dataItem.aggregates[field]?.[column.agg];
    if (aggregateValue !== undefined) {
      return `${column.groupfooterTemplate} : ${aggregateValue}`;
    }
  }
  return '';
});
</script>
