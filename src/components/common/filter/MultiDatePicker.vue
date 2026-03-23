<template>
  <div style="display: flex; align-items: flex-start">
    <p class="box-label" v-if="title">{{ title }}</p>
    <Button v-if="false" @click="openDatePicker">{{ $t('setting') }}</Button>
    <Calendar
      :min="min"
      :max="max"
      :mode="'multiple'"
      :value="selectedDates"
      @change="handleChange"
    />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { defineProps, defineEmits, onMounted } from 'vue';
import { Calendar } from '@progress/kendo-vue-dateinputs';
import { Button } from '@progress/kendo-vue-buttons';

const props = defineProps({
  max: {
    type: Date,
    required: false,
    default: undefined,
  },
  min: {
    type: Date,
    required: false,
    default: undefined,
  },
  title: {
    type: String,
    required: false,
    default: null,
  },
  defaultDate: {
    type: Array,
    required: false,
    default: () => [],
  },
});

const emit = defineEmits(['onDateChange']);

const selectedDates = ref([]);

onMounted(() => {
  if (props.defaultDate.length > 0) {
    selectedDates.value = props.defaultDate;
  }
});

const handleChange = e => {
  if (!Array.isArray(e.value)) return;
  selectedDates.value = e.value;
  emit('onDateChange', selectedDates.value);
};

const openDatePicker = () => {
  // Implement your date picker opening logic if needed
};
</script>

<style scoped>
/* Add your styles here */
</style>
