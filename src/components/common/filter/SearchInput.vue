<template>
  <p class="box-label" v-if="title">{{ title }}</p>
  <TextBox
    :value="searchValue"
    :placeholder="placeholder"
    :readonly="readonly"
    :style="width ? { width: width === 0 ? '100%' : width + 'px' } : {}"
    :input-suffix="'suffix'"
    @input="handleInput"
    @keyup.enter="handleSearch"
  >
    <template v-slot:suffix>
      <SvgIcon
        v-if="searchValue !== EMPTY_VALUE || readonly"
        @click="handleClear"
        :icon="xIcon"
      />
      <InputSeparator />
      <Button
        :theme-color="'primary'"
        :fill-mode="'flat'"
        :rounded="null"
        @click="handleSearch"
      >
        <SvgIcon :icon="searchIcon" />
      </Button>
    </template>
  </TextBox>
</template>

<script setup>
import { ref, watch } from 'vue';
import { defineProps, defineEmits, onMounted } from 'vue';
import { TextBox, InputSeparator } from '@progress/kendo-vue-inputs';
import { Button } from '@progress/kendo-vue-buttons';
import { SvgIcon } from '@progress/kendo-vue-common';
import { xIcon, searchIcon } from '@progress/kendo-svg-icons';

const props = defineProps({
  title: {
    type: String,
    required: false,
    default: null,
  },
  width: {
    type: Number,
    required: false,
    default: 250,
  },
  value: {
    type: String,
    required: false,
    default: '',
  },
  readonly: {
    type: Boolean,
    required: false,
    default: false,
  },
  placeholder: {
    type: String,
    required: false,
    default: '검색어를 입력해주세요',
  },
});

const emit = defineEmits(['input', 'onSearch', 'clear']);

const searchValue = ref(props.value);
const EMPTY_VALUE = '';

watch(
  () => props.value,
  newVal => {
    searchValue.value = newVal;
  }
);

const handleClear = () => {
  searchValue.value = EMPTY_VALUE;
  emit('input', searchValue.value);
  emit('clear', searchValue.value);
};

const handleSearch = () => {
  emit('onSearch', searchValue.value);
};

const handleInput = e => {
  searchValue.value = e.value;
  emit('input', searchValue.value);
};
</script>

<style scoped>
/* Add your styles here */
</style>
