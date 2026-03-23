<template>
  <div class="row">
    <div class="col-xs-12 col-md-12 example-col">
      <p class="box-label" v-if="title">{{ title }}</p>
      <DatePicker
        :style="{ width: '230px' }"
        :value="parsedValue"
        :min="parsedMin"
        :max="parsedMax"
        :disabled="disabled"
        @change="handleChange"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { defineProps, defineEmits } from 'vue';
import { DatePicker } from '@progress/kendo-vue-dateinputs';
import Utils from '@/utils/common.js';

const props = defineProps({
  title: {
    type: String,
    required: false,
    default: null,
  },
  value: {
    type: String,
    required: true,
    default: Utils.formatDate(new Date()),
  },
  min: {
    type: String,
    default: null,
  },
  max: {
    type: String,
    default: null,
  },
  disabled: {
    type: Boolean,
    required: false,
    default: false,
  },
});

const emit = defineEmits(['input']);

const parseDate = dateString => {
  if (dateString) {
    return dateString.length > 10
      ? new Date(dateString.slice(0, 11))
      : new Date(dateString);
  }
  return null;
};

const parsedValue = computed(() => parseDate(props.value));
const parsedMin = computed(() => parseDate(props.min));
const parsedMax = computed(() => parseDate(props.max));

const handleChange = event => {
  const formattedDate = Utils.formatDate(event.value);
  emit('input', formattedDate);
};
</script>
