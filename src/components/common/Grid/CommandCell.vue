<template>
  <div>
    <div v-if="!dataItem.inEdit">
      <ButtonGroup>
        <Button :theme-color="'primary'" :size="'medium'" @click="editHandler">
          수정
        </Button>
        <Button :size="'medium'" @click="deleteRow"> 삭제 </Button>
      </ButtonGroup>
    </div>
    <div v-else>
      <ButtonGroup>
        <Button :theme-color="'primary'" :size="'medium'" @click="handleSave">
          {{ dataItem.isNew ? '저장' : '수정 완료' }}
        </Button>
        <Button :size="'medium'" @click="handleCancel">
          {{ dataItem.isNew ? '추가 취소' : '수정취소' }}
        </Button>
      </ButtonGroup>
    </div>
  </div>
</template>

<script setup>
import { Button, ButtonGroup } from '@progress/kendo-vue-buttons';
import { defineProps, defineEmits } from 'vue';

// Props
const props = defineProps({
  dataItem: {
    type: Object,
    required: true,
  },
  column: {
    type: Object,
    required: false,
  },
});

// Emits
const emit = defineEmits([
  'edit',
  'deleteRow',
  'insertRow',
  'updateRow',
  'resetRow',
]);

const handleSave = () => {
  if (props.dataItem.isNew) {
    insertRow();
  } else {
    updateRow();
  }
};

const handleCancel = () => {
  if (props.dataItem.isNew) {
    deleteRow();
  } else {
    resetRow();
  }
};

const editHandler = () => {
  emit('edit', { item: props.dataItem, column: props.column });
};

const deleteRow = () => {
  emit('deleteRow', { item: props.dataItem });
};

const insertRow = () => {
  emit('insertRow', { item: props.dataItem });
};

const updateRow = () => {
  emit('updateRow', { item: props.dataItem });
};

const resetRow = () => {
  emit('resetRow', { item: props.dataItem });
};
</script>

<style scoped>
.stack-row {
  display: flex;
  gap: 10px;
  max-width: 100%;
}
</style>
