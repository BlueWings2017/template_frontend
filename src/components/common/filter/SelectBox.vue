<template>
  <p class="box-label" v-if="title">{{ title }}</p>

  <template v-if="isMultiSelect">
    <MultiSelect
      :style="width ? { width: width === 0 ? '100%' : width + 'px' } : {}"
      :data-items="dataItems"
      :text-field="'text'"
      :data-item-key="'value'"
      :value-field="'value'"
      :value="value"
      :disabled="disabled"
      :auto-close="false"
      :filterable="true"
      :tags="tags"
      @change="onSelectChange"
    />
  </template>
  <template v-else>
    <DropDownList
      :style="width ? { width: width === 0 ? '100%' : width + 'px' } : {}"
      :data-items="dataItems"
      :text-field="'text'"
      :data-item-key="'value'"
      :value-field="'value'"
      :value="value"
      :disabled="disabled"
      @change="onSelectChange"
    />
  </template>
</template>

<script setup>
import { defineProps, defineEmits, computed } from 'vue';
import { DropDownList, MultiSelect } from '@progress/kendo-vue-dropdowns';

const props = defineProps({
  isMultiSelect: {
    type: Boolean,
    required: false,
    default: false,
  },
  title: {
    type: String,
    required: false,
    default: null,
  },
  width: {
    type: Number,
    required: false,
  },
  dataItems: {
    type: Array,
    required: true,
  },
  value: {
    type: Object,
    required: false,
    default: null,
  },
  disabled: {
    type: Boolean,
    required: false,
    default: false,
  },
});

const emit = defineEmits(['onSelectChange']);

const tags = computed(() => {
  return props.value.length > 1
    ? [
        {
          text: `Selected: ${props.value[0].text} and ${
            props.value.length - 1
          } more`,
          data: [...props.value],
        },
      ]
    : props.value.length > 0
    ? [
        {
          text: props.value[0].text,
          data: [...props.value],
        },
      ]
    : [];
});

const onSelectChange = e => {
  emit('onSelectChange', e.value);
};
</script>
