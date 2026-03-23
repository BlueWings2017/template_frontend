<template>
  <p class="box-label" v-if="title">{{ title }}</p>
  <Input
    :id="id"
    v-model="currentValue"
    maxlength="11"
    :disabled="disabled"
    @blur="addStPn"
    @focus="delStPn"
    oninput="this.value = this.value.replace(/[^0-9]/, '').slice(0,11)"
    @change="handleChange"
  />
</template>

<script setup>
import { ref, watch } from 'vue';
import { defineProps, defineEmits } from 'vue';
import { Input } from '@progress/kendo-vue-inputs';
import { useStore } from 'vuex';

const props = defineProps({
  defaultValue: {
    type: String,
    default: '',
  },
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
  disabled: {
    type: Boolean,
    required: false,
    default: false,
  },
});

const emit = defineEmits(['change', 'input']);
const store = useStore();

const currentValue = ref(props.defaultValue);

watch(
  () => props.defaultValue,
  newValue => {
    currentValue.value = newValue;
  }
);

watch(currentValue, newValue => {
  emit('input', newValue);
});

const addHyphen = () => {
  let value = currentValue.value ? currentValue.value.toString() : '';
  if (value.startsWith('02')) {
    if (value.length === 10) {
      return value.replace(/(\d{2})(\d{4})(\d{4})/, '$1-$2-$3');
    } else if (value.length === 9) {
      return value.replace(/(\d{2})(\d{3})(\d{4})/, '$1-$2-$3');
    } else {
      store.dispatch('alertModal/showAlert', {
        title: '알림',
        contents: '올바른 전화번호를 입력해 주세요',
      });
      return null;
    }
  } else if (value.length === 11) {
    return value.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
  } else if (value.length === 10) {
    return value.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
  }
  store.dispatch('alertModal/showAlert', {
    title: '알림',
    contents: '올바른 전화번호를 입력해 주세요',
  });
  return null;
};

const deleteHyphen = () => {
  let value = currentValue.value ? currentValue.value.toString() : '';
  return value.length ? value.replace(/-/g, '') : value;
};

const handleChange = event => {
  let newValue = event.target.value.replace(/[^0-9]/g, ''); // 숫자가 아닌 문자를 제거
  if (newValue.length <= 11) {
    currentValue.value = newValue;
    emit('change', newValue);
  }
};

const addStPn = () => {
  currentValue.value = addHyphen();
};

const delStPn = () => {
  currentValue.value = deleteHyphen();
};
</script>

<style scoped>
/* Add your styles here */
</style>
