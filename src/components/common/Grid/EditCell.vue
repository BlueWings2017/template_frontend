<template>
  <div v-if="!dataItem.inEdit">
    <ButtonGroup>
      <Button :theme-color="'primary'" :size="'medium'" @click="editHandler">
        수정
      </Button>
    </ButtonGroup>
  </div>
  <div v-else>
    <ButtonGroup>
      <Button :size="'medium'" @click="handleCancel">
        {{ dataItem.isNew ? '추가 취소' : '수정취소' }}
      </Button>
    </ButtonGroup>
  </div>
</template>

<script setup>
import { Button, ButtonGroup } from '@progress/kendo-vue-buttons';
import { defineProps, defineEmits } from 'vue';

//NOTE - Props
const props = defineProps({
  dataItem: {
    type: Object,
    required: true,
  },
  column: {
    type: Object,
    required: true,
  },
});

//NOTE - Emits
const emit = defineEmits(['edit', 'deleteRow', 'resetRow']);

//NOTE - Methods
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

const resetRow = () => {
  emit('resetRow', { item: props.dataItem });
};
// const updateTempRow = () => {
//   emit('updateTempRow', { item: props.dataItem });
// };
</script>
