<template>
  <p class="box-label" v-if="title">{{ title }}</p>
  <DropDownList
    :id="id"
    :style="{ width: '230px' }"
    :text-field="textField"
    :data-item-key="dataItemKey"
    :value="value"
    :data-items="filteredItems"
    :filterable="isFilter"
    :disabled="disabled"
    @change="onChange"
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
  id: {
    type: String,
    required: false,
    default: null,
  },
  isFilter: {
    type: Boolean,
    required: false,
    default: true,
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
  disabled: {
    type: Boolean,
    required: false,
    default: false,
  },
  textField: {
    type: String,
    required: true,
  },
  dataItemKey: {
    type: String,
    required: true,
  },
  defaultValue: {
    required: false,
    default: null,
  },
  reset: {
    type: Boolean,
    required: false,
    default: false,
  },
  resetValue: {
    type: String,
    required: false,
    default: null,
  },
  placeHolder: {
    type: String,
    required: false,
    default: '전체',
  },
});

const emit = defineEmits(['input']);

const dataItems = ref([]);
const value = ref({});
const filter = ref('');
const lastParam = ref(JSON.stringify(props.param));
const lastDefaultValue = ref(props.defaultValue);

const emptyItem = ref({ [props.textField]: 'loading ...' });

const defaultItem = computed(() => ({
  [props.textField]: props.placeHolder,
  [props.dataItemKey]: null,
}));

const filteredItems = computed(() => {
  const filterText = filter.value.toLowerCase();
  return dataItems.value.filter(item => {
    const value = item[props.textField];
    return value.toString().toLowerCase().includes(filterText);
  });
});

const requestData = async () => {
  try {
    const response = await Axios.post(props.apiUrl, props.param);
    const items = response.data.map(item => ({
      [props.dataItemKey]: item[props.dataItemKey],
      [props.textField]: item[props.textField],
    }));
    dataItems.value = [defaultItem.value, ...items];
  } catch (error) {
    console.error(error);
  }
};

const setInitialValue = () => {
  const initialValue = dataItems.value.find(
    item => item[props.dataItemKey] === props.defaultValue
  );
  if (initialValue) {
    value.value = initialValue;
  } else {
    value.value = defaultItem.value;
  }
  emit('input', value.value);
};

const setResetValue = () => {
  const resetValue = dataItems.value.find(
    item => item[props.dataItemKey] === props.resetValue
  );
  if (resetValue) {
    value.value = resetValue;
  } else {
    value.value = defaultItem.value;
  }
  emit('input', value.value);
};

const onFilterChange = event => {
  filter.value = event.filter.value;
};

const onChange = event => {
  const selectedValue = event.value;
  if (
    selectedValue &&
    selectedValue[props.textField] === emptyItem.value[props.textField]
  ) {
    return;
  }
  value.value = selectedValue;
  emit('input', selectedValue);
};

watch(
  () => props.param,
  (newParam, oldParam) => {
    if (JSON.stringify(newParam) !== lastParam.value) {
      lastParam.value = JSON.stringify(newParam);
      requestData();
      setResetValue();
    }
  },
  { deep: true }
);

watch(
  () => props.defaultValue,
  (newValue, oldValue) => {
    if (newValue && newValue !== lastDefaultValue.value) {
      lastDefaultValue.value = newValue;
      setInitialValue();
    }
  },
  { deep: true }
);

watch(
  () => props.reset,
  newValue => {
    if (newValue) {
      setResetValue();
    }
  }
);

onMounted(async () => {
  await requestData();
  setInitialValue();
});
</script>
