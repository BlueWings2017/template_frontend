<template>
  <p class="box-label" v-if="title">{{ title }}</p>
  <RadioGroup
    :id="id"
    :layout="layout"
    :value="value"
    :disabled="disabled"
    :data-items="dataItems"
    @change="handleChange"
  />
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';
import { RadioGroup } from '@progress/kendo-vue-inputs';

const props = defineProps({
  title: {
    type: String,
    required: false,
    default: null,
  },
  id: {
    type: String,
    required: false,
    default: null,
  },
  layout: {
    type: String,
    required: false,
    default: 'horizontal',
  },
  dataItems: {
    type: Array,
    required: true,
  },
  value: {
    required: false,
    default: null,
  },
  disabled: {
    type: Boolean,
    required: false,
    default: false,
  },
});

const emit = defineEmits(['onRadioChange']);

const handleChange = e => {
  emit('onRadioChange', e.value);
};
</script>
