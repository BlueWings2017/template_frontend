<template>
  <p class="box-label" v-if="title">{{ title }}</p>
  <ul class="tabs-wrap" :style="{ width: style.width }">
    <li
      v-for="item in dataItems"
      :key="item.id"
      :class="{ active: isSelected(item) }"
      @click="() => handleClick(item)"
    >
      {{ item.label }}
    </li>
  </ul>
</template>

<script setup>
import { ref, watch, defineProps, defineEmits } from 'vue';

const props = defineProps({
  style: {
    type: Object,
    required: false,
    default: () => ({
      width: '100%',
    }),
  },
  isSingle: {
    type: Boolean,
    required: false,
    default: true,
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
    type: Array,
    required: false,
    default: () => [],
  },
});

const emit = defineEmits(['onClickSelectButton']);
const selectedItems = ref([...props.value]);

watch(
  () => props.value,
  newValue => {
    selectedItems.value = [...newValue];
  }
);

const handleClick = item => {
  if (props.isSingle) {
    selectedItems.value = [item];
  } else {
    const index = selectedItems.value.findIndex(v => v.id === item.id);
    if (index > -1) {
      selectedItems.value.splice(index, 1);
    } else {
      selectedItems.value.push(item);
    }
  }
  emit('onClickSelectButton', selectedItems.value);
};

const isSelected = item => {
  return selectedItems.value.some(v => v.id === item.id);
};
</script>
