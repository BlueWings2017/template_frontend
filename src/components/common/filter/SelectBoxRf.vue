<template>
  <p class="box-label" v-if="title">{{ title }}</p>

  <DropDownList
    :style="width ? { width: width === 0 ? '100%' : width + 'px' } : {}"
    :data-items="filteredItems"
    :text-field="textField"
    :value-field="dataItemKey"
    :value="value"
    :default-item="defaultItem"
    :disabled="disabled"
    @change="onSelectChange"
    @filterchange="onFilterChange"
  />
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import { defineProps, defineEmits } from 'vue';
import { DropDownList } from '@progress/kendo-vue-dropdowns';
import Axios from '@/services/axios.js';

const props = defineProps({
  title: {
    type: String,
    required: false,
    default: null,
  },
  width: {
    type: Number,
    required: false,
  },
  disabled: {
    type: Boolean,
    required: false,
    default: false,
  },
  apiUrl: {
    type: String,
    required: true,
  },
  param: {
    type: Object,
    required: false,
    default: () => ({}),
  },
  textField: {
    type: String,
    required: true,
  },
  dataItemKey: {
    type: String,
    required: true,
  },
  defaultText: {
    type: String,
    required: false,
    default: () => '전체',
  },
  defaultValue: {
    type: String,
    required: false,
    default: () => null,
  },
});

const emit = defineEmits(['input']);

const list = ref([]);
const filter = ref('');

const requestData = async () => {
  try {
    const response = await Axios.post(props.apiUrl, props.param);
    const items = response.data.map(item => ({
      [props.dataItemKey]: item[props.dataItemKey],
      [props.textField]: item[props.textField],
    }));
    list.value = items;
  } catch (error) {
    console.error('selectBoxRf E:', error);
  }
};

const filteredItems = computed(() => {
  const filterValue = filter.value.toLowerCase();
  return list.value.filter(item =>
    item[props.textField].toLowerCase().includes(filterValue)
  );
});

const defaultItem = computed(() => ({
  [props.textField]: props.defaultText,
  [props.dataItemKey]: props.defaultValue,
}));

const onFilterChange = event => {
  filter.value = event.filter.value;
};

const onSelectChange = e => {
  emit('input', e.value);
};

watch(
  () => props.param,
  () => {
    requestData();
  },
  { deep: true }
);

onMounted(() => {
  requestData();
});
</script>

<style scoped>
/* Add your styles here */
</style>
