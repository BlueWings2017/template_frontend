<template>
  <p class="box-label" v-if="title">{{ title }}</p>
  <template v-for="item in dataItems" :key="item.value">
    <Checkbox
      :style="{
        height: height ? height + 'px' : undefined,
        marginRight: '12px',
      }"
      v-if="dataItems.length === 1"
      :value="tempValue"
      :label="item.label"
      :label-placement="item.labelPlacement"
      :disabled="disabled"
      @change="handleChange"
    />
    <Checkbox
      :style="{
        height: height ? height + 'px' : undefined,
        marginRight: '12px',
      }"
      v-else
      :value="tempValue.includes(item.value)"
      :label="item.label"
      :label-placement="item.labelPlacement"
      :id="item.value"
      :disabled="item.disabled"
      @change="handleChange"
    />
  </template>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { defineProps, defineEmits } from 'vue';
import { Checkbox } from '@progress/kendo-vue-inputs';

const props = defineProps({
  height: {
    type: Number,
    require: false,
  },
  title: {
    type: String,
    required: false,
    default: null,
  },
  dataItems: {
    type: Array,
    required: true,
  },
  value: {
    type: [Array, Boolean],
    required: false,
    default: null,
  },
  disabled: {
    type: Boolean,
    require: false,
    default: false,
  },
});

const emit = defineEmits(['onCheckChange']);

const tempValue = ref(
  props.value !== null ? props.value : props.dataItems.length === 1 ? false : []
);

const handleChange = event => {
  if (props.dataItems.length === 1) {
    tempValue.value = event.value;
  } else {
    if (event.value) {
      tempValue.value.push(event.e.target.id);
    } else {
      tempValue.value = tempValue.value.filter(x => x !== event.e.target.id);
    }
    tempValue.value = tempValue.value.map(x => x);
  }

  emit('onCheckChange', tempValue.value);
};

watch(
  () => props.value,
  newValue => {
    tempValue.value = newValue;
  }
);
</script>
