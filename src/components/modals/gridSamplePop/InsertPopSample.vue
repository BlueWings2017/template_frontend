<template>
  <div class="modal-wrap" :class="{ active: visible }" @click="handleCancel">
    <div class="modal center-modal" @click.stop>
      <div class="pop-title-wrap">
        <p class="pop-tit">{{ title }}</p>
        <BtnIcClose @click="$emit('close')" />
      </div>
      <div class="contents white stack-column" style="gap: 20px">
        <div v-for="column in columns" :key="column.field" class="form-group">
          <label :for="column.field">{{ column.title }}</label>
          <component
            :is="getInputComponent(column.cell)"
            v-model="formData[column.field]"
            :options="column.options || []"
            :check-value="column.checkValue || {}"
          />
        </div>
        <div class="bottom-button-area none-border">
          <Button theme-color="primary" @click="handleSubmit"> 확인 </Button>
          <Button class="g-bg" @click="handleCancel"> 취소 </Button>
        </div>
      </div>
    </div>
    <div class="back">&nbsp;</div>
  </div>
</template>

<script setup>
import { reactive, watch, toRefs } from 'vue';
import { Button } from '@progress/kendo-vue-buttons';
import BtnIcClose from '@/components/btn/BtnIcClose.vue';

// Define props
const props = defineProps({
  title: String,
  visible: Boolean,
  columns: Array,
  defaultData: Object,
});

// Emit events
const emit = defineEmits(['close', 'insert', 'update']);

// Reactive formData
const formData = reactive({ ...props.defaultData });

// Watch for changes in defaultData and update formData
watch(
  () => props.defaultData,
  newVal => {
    Object.assign(formData, newVal);
  },
  { immediate: true }
);

const getInputComponent = cellType => {
  const components = {
    inputCell: 'input',
    phoneCell: 'input',
    dateCell: 'input',
    checkCell: 'input',
    numCell: 'input',
    selectCell: 'select',
  };
  return components[cellType] || 'input';
};

const handleSubmit = () => {
  if (props.defaultData.isNew) {
    emit('insert', { item: formData });
  } else {
    emit('update', { item: formData });
  }
  close();
};

const handleCancel = () => {
  close();
};

const close = () => {
  emit('close');
};
</script>
